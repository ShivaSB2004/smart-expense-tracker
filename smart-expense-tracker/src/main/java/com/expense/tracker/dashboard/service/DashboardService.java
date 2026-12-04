
package com.expense.tracker.dashboard.service;

import com.expense.tracker.budget.entity.Budget;
import com.expense.tracker.budget.repository.BudgetRepository;
import com.expense.tracker.dashboard.dto.DashboardResponse;

import com.expense.tracker.expense.entity.Expense;
import com.expense.tracker.expense.repository.ExpenseRepository;

import com.expense.tracker.expense.detection.service.RecurringExpenseService;
import com.expense.tracker.expense.detection.service.UnusualExpenseService;
import com.expense.tracker.expense.detection.dto.RecurringExpenseResponse;
import com.expense.tracker.expense.detection.dto.UnusualExpenseResponse;

import com.expense.tracker.income.entity.Income;
import com.expense.tracker.income.repository.IncomeRepository;

import com.expense.tracker.subscription.service.SubscriptionService;
import com.expense.tracker.subscription.dto.SubscriptionResponse;
import com.expense.tracker.subscription.dto.SubscriptionSummaryResponse;

import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class DashboardService {

    private final ExpenseRepository expenseRepository;
    private final BudgetRepository budgetRepository;
    private final IncomeRepository incomeRepository;
    private final UserRepository userRepository;

    private final SubscriptionService subscriptionService;
    private final RecurringExpenseService recurringExpenseService;
    private final UnusualExpenseService unusualExpenseService;

    public DashboardService(
            ExpenseRepository expenseRepository,
            BudgetRepository budgetRepository,
            IncomeRepository incomeRepository,
            UserRepository userRepository,
            SubscriptionService subscriptionService,
            RecurringExpenseService recurringExpenseService,
            UnusualExpenseService unusualExpenseService) {

        this.expenseRepository = expenseRepository;
        this.budgetRepository = budgetRepository;
        this.incomeRepository = incomeRepository;
        this.userRepository = userRepository;

        this.subscriptionService = subscriptionService;
        this.recurringExpenseService = recurringExpenseService;
        this.unusualExpenseService = unusualExpenseService;
    }

    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()
                || authentication.getPrincipal().equals("anonymousUser")) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Please log in first");
        }

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "User not found"));
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboard(String month) {

        User user = getCurrentUser();

        YearMonth yearMonth;

        try {
            yearMonth = YearMonth.parse(month);
        } catch (Exception exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid month. Use YYYY-MM format, for example 2026-10");
        }

        LocalDate startDate = yearMonth.atDay(1);
        LocalDate endDate = yearMonth.atEndOfMonth();

        // Fetch monthly expenses
        List<Expense> expenses =
                expenseRepository.findByUserAndExpenseDateBetween(
                        user, startDate, endDate);

        // Fetch monthly budgets
        List<Budget> budgets =
                budgetRepository.findByUserAndBudgetMonth(user, month);

        // Fetch monthly income
        List<Income> incomes =
                incomeRepository.findByUserAndIncomeDateBetween(
                        user, startDate, endDate);

        BigDecimal totalExpenses = BigDecimal.ZERO;
        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalBudget = BigDecimal.ZERO;

        Map<String, BigDecimal> categoryBreakdown = new HashMap<>();
        Map<String, BigDecimal> incomeSourceBreakdown = new HashMap<>();

        // Calculate expenses
        for (Expense expense : expenses) {

            BigDecimal amount = expense.getAmount();

            totalExpenses = totalExpenses.add(amount);

            categoryBreakdown.merge(
                    expense.getCategory(),
                    amount,
                    BigDecimal::add);
        }

        // Calculate income
        for (Income income : incomes) {

            BigDecimal amount = income.getAmount();

            totalIncome = totalIncome.add(amount);

            incomeSourceBreakdown.merge(
                    income.getSource(),
                    amount,
                    BigDecimal::add);
        }

        // Calculate total budget
        for (Budget budget : budgets) {
            totalBudget = totalBudget.add(budget.getAmount());
        }

        // Calculate savings
        BigDecimal savings = totalIncome.subtract(totalExpenses);

        // Calculate savings percentage
        BigDecimal savingsPercentage = BigDecimal.ZERO;

        if (totalIncome.compareTo(BigDecimal.ZERO) > 0) {

            savingsPercentage = savings.multiply(BigDecimal.valueOf(100))
                    .divide(totalIncome, 2, RoundingMode.HALF_UP);
        }

        // Calculate expense statistics
        long totalTransactions = expenses.size();

        BigDecimal averageExpense = BigDecimal.ZERO;

        if (totalTransactions > 0) {

            averageExpense = totalExpenses.divide(
                    BigDecimal.valueOf(totalTransactions),
                    2,
                    RoundingMode.HALF_UP);
        }

        BigDecimal remainingBudget = totalBudget.subtract(totalExpenses);

        // Generate budget alerts
        List<String> alerts = new ArrayList<>();

        for (Budget budget : budgets) {

            String categoryKey = budget.getCategory()
                    .trim()
                    .toLowerCase(Locale.ROOT);

            BigDecimal spent = categoryBreakdown.entrySet()
                    .stream()
                    .filter(entry -> entry.getKey().trim()
                            .toLowerCase(Locale.ROOT)
                            .equals(categoryKey))
                    .map(Map.Entry::getValue)
                    .findFirst()
                    .orElse(BigDecimal.ZERO);

            BigDecimal percentage = spent.multiply(BigDecimal.valueOf(100))
                    .divide(budget.getAmount(), 2, RoundingMode.HALF_UP);

            if (percentage.compareTo(BigDecimal.valueOf(100)) > 0) {

                alerts.add(budget.getCategory()
                        + " budget exceeded!");

            } else if (percentage.compareTo(BigDecimal.valueOf(80)) >= 0) {

                alerts.add(budget.getCategory()
                        + " budget is nearing its limit!");
            }
        }

        // Fetch subscription summary
        SubscriptionSummaryResponse subscriptionSummary =
                subscriptionService.getSubscriptionSummary();

        // Fetch upcoming renewals within 30 days
        List<SubscriptionResponse> upcomingRenewals =
                subscriptionService.getUpcomingRenewals(30);

        // Detect recurring expenses
        List<RecurringExpenseResponse> recurringExpenses =
                recurringExpenseService.detectRecurringExpenses();

        // Detect unusual expenses
        List<UnusualExpenseResponse> unusualExpenses =
                unusualExpenseService.detectUnusualExpenses();

        // Add smart alerts
        if (!unusualExpenses.isEmpty()) {
            alerts.add("Unusual expenses detected. Please review your spending.");
        }

        if (!upcomingRenewals.isEmpty()) {
            alerts.add("You have upcoming subscription renewals.");
        }

        return new DashboardResponse(
                month,
                totalIncome,
                totalExpenses,
                savings,
                savingsPercentage,
                totalTransactions,
                averageExpense,
                totalBudget,
                remainingBudget,
                categoryBreakdown,
                incomeSourceBreakdown,
                alerts,
                subscriptionSummary,
                upcomingRenewals,
                recurringExpenses,
                unusualExpenses
        );
    }
}
