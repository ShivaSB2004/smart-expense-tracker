package com.expense.tracker.budget.service;

import com.expense.tracker.budget.dto.BudgetRequest;
import com.expense.tracker.budget.dto.BudgetResponse;
import com.expense.tracker.budget.dto.BudgetUtilizationResponse;
import com.expense.tracker.budget.entity.Budget;
import com.expense.tracker.budget.repository.BudgetRepository;

import com.expense.tracker.expense.entity.Expense;
import com.expense.tracker.expense.repository.ExpenseRepository;

import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeParseException;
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
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;
    private final ExpenseRepository expenseRepository;

    // Constructor injection
    public BudgetService(
            BudgetRepository budgetRepository,
            UserRepository userRepository,
            ExpenseRepository expenseRepository) {

        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
        this.expenseRepository = expenseRepository;
    }

    // Get currently logged-in user
    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "User is not authenticated"
            );
        }

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"
                ));
    }

    // Validate month format
    private void validateMonth(String month) {

        try {
            YearMonth.parse(month);

        } catch (DateTimeParseException | NullPointerException ex) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid budget month. Use YYYY-MM format."
            );
        }
    }

    // Convert Budget entity into response DTO
    private BudgetResponse mapToResponse(Budget budget) {

        return new BudgetResponse(
                budget.getId(),
                budget.getCategory(),
                budget.getAmount(),
                budget.getBudgetMonth(),
                budget.getCreatedAt()
        );
    }

    // Create budget
    @Transactional
    public BudgetResponse createBudget(BudgetRequest request) {

        User user = getCurrentUser();

        String category = request.category().trim();
        String month = request.budgetMonth();

        validateMonth(month);

        boolean alreadyExists =
                budgetRepository.existsByUserAndCategoryAndBudgetMonth(
                        user, category, month
                );

        if (alreadyExists) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "A budget already exists for this category and month"
            );
        }

        Budget budget = new Budget();

        budget.setCategory(category);
        budget.setAmount(request.amount());
        budget.setBudgetMonth(month);
        budget.setUser(user);

        Budget savedBudget = budgetRepository.save(budget);

        return mapToResponse(savedBudget);
    }

    // Get all budgets belonging to logged-in user
    @Transactional(readOnly = true)
    public List<BudgetResponse> getAllBudgets() {

        User user = getCurrentUser();

        return budgetRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get budgets for a particular month
    @Transactional(readOnly = true)
    public List<BudgetResponse> getBudgetsByMonth(String month) {

        User user = getCurrentUser();

        validateMonth(month);

        return budgetRepository.findByUserAndBudgetMonth(user, month)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Update budget
    @Transactional
    public BudgetResponse updateBudget(
            Long budgetId,
            BudgetRequest request) {

        User user = getCurrentUser();

        Budget budget = budgetRepository.findByIdAndUser(budgetId, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Budget not found"
                ));

        String category = request.category().trim();
        String month = request.budgetMonth();

        validateMonth(month);

        boolean duplicate = budgetRepository
                .findByUserAndBudgetMonth(user, month)
                .stream()
                .anyMatch(existing ->
                        !existing.getId().equals(budgetId)
                        && existing.getCategory().equalsIgnoreCase(category)
                );

        if (duplicate) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Another budget already exists for this category and month"
            );
        }

        budget.setCategory(category);
        budget.setAmount(request.amount());
        budget.setBudgetMonth(month);

        Budget updatedBudget = budgetRepository.save(budget);

        return mapToResponse(updatedBudget);
    }

    // Delete budget
    @Transactional
    public void deleteBudget(Long budgetId) {

        User user = getCurrentUser();

        Budget budget = budgetRepository.findByIdAndUser(budgetId, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Budget not found"
                ));

        budgetRepository.delete(budget);
    }

    // Calculate budget utilization
    @Transactional(readOnly = true)
    public List<BudgetUtilizationResponse> getBudgetUtilization(
            String month) {

        User user = getCurrentUser();

        validateMonth(month);

        YearMonth yearMonth = YearMonth.parse(month);

        LocalDate startDate = yearMonth.atDay(1);
        LocalDate endDate = yearMonth.atEndOfMonth();

        // Get user's budgets for selected month
        List<Budget> budgets =
                budgetRepository.findByUserAndBudgetMonth(user, month);

        // Get user's expenses for selected month
        List<Expense> expenses =
                expenseRepository.findByUserAndExpenseDateBetween(
                        user, startDate, endDate
                );

        // Group spending by category
        Map<String, BigDecimal> spendingByCategory = new HashMap<>();

        for (Expense expense : expenses) {

            String categoryKey = expense.getCategory()
                    .trim()
                    .toLowerCase(Locale.ROOT);

            spendingByCategory.merge(
                    categoryKey,
                    expense.getAmount(),
                    BigDecimal::add
            );
        }

        List<BudgetUtilizationResponse> results = new ArrayList<>();

        // Calculate utilization for each budget
        for (Budget budget : budgets) {

            String categoryKey = budget.getCategory()
                    .trim()
                    .toLowerCase(Locale.ROOT);

            BigDecimal spent = spendingByCategory.getOrDefault(
                    categoryKey,
                    BigDecimal.ZERO
            );

            BigDecimal budgetAmount = budget.getAmount();

            BigDecimal remaining = budgetAmount.subtract(spent);

            BigDecimal percentage = spent
                    .multiply(BigDecimal.valueOf(100))
                    .divide(budgetAmount, 2, RoundingMode.HALF_UP);

            String status;

            if (percentage.compareTo(BigDecimal.valueOf(100)) > 0) {
                status = "EXCEEDED";

            } else if (percentage.compareTo(BigDecimal.valueOf(80)) >= 0) {
                status = "NEAR_LIMIT";

            } else {
                status = "ON_TRACK";
            }

            results.add(new BudgetUtilizationResponse(
                    budget.getId(),
                    budget.getCategory(),
                    budgetAmount,
                    spent,
                    remaining,
                    percentage,
                    status
            ));
        }

        return results;
    }
}