
package com.expense.tracker.expense.detection.service;

import com.expense.tracker.expense.detection.dto.RecurringExpenseResponse;
import com.expense.tracker.expense.entity.Expense;
import com.expense.tracker.expense.repository.ExpenseRepository;
import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class RecurringExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public RecurringExpenseService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));
    }

    public List<RecurringExpenseResponse> detectRecurringExpenses() {

        User user = getCurrentUser();

        List<Expense> expenses = expenseRepository.findByUser(user);

        Map<String, List<Expense>> groupedExpenses = expenses.stream()
                .filter(expense -> expense.getDescription() != null
                        && !expense.getDescription().isBlank())
                .collect(Collectors.groupingBy(expense ->
                        expense.getDescription().trim().toLowerCase()
                                + "|" + expense.getAmount().stripTrailingZeros()
                ));

        return groupedExpenses.values().stream()
                .filter(group -> group.size() >= 2)
                .filter(group -> hasDifferentMonths(group))
                .map(this::buildResponse)
                .toList();
    }

    private boolean hasDifferentMonths(List<Expense> expenses) {

        long uniqueMonths = expenses.stream()
                .map(expense -> YearMonth.from(expense.getExpenseDate()))
                .distinct()
                .count();

        return uniqueMonths >= 2;
    }

    private RecurringExpenseResponse buildResponse(List<Expense> expenses) {

        Expense firstExpense = expenses.get(0);

        List<LocalDate> dates = expenses.stream()
                .map(Expense::getExpenseDate)
                .sorted()
                .toList();

        BigDecimal monthlyCost = firstExpense.getAmount()
                .setScale(2, RoundingMode.HALF_UP);

        return new RecurringExpenseResponse(
                firstExpense.getDescription(),
                firstExpense.getCategory(),
                firstExpense.getAmount(),
                expenses.size(),
                dates,
                "MONTHLY",
                monthlyCost
        );
    }
}
