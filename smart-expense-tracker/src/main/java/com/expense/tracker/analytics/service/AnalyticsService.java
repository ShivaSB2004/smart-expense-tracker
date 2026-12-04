package com.expense.tracker.analytics.service;

import com.expense.tracker.analytics.dto.MonthlyAnalyticsResponse;
import com.expense.tracker.expense.entity.Expense;
import com.expense.tracker.expense.repository.ExpenseRepository;
import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AnalyticsService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public AnalyticsService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    public MonthlyAnalyticsResponse getMonthlyAnalytics(String month) {

        // Validate the month format, for example: 2026-10
        YearMonth yearMonth;

        try {
            yearMonth = YearMonth.parse(month);
        } catch (DateTimeParseException | NullPointerException ex) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid month. Use YYYY-MM format."
            );
        }

        // Get the currently authenticated user
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || authentication.getPrincipal().equals("anonymousUser")) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "User is not authenticated"
            );
        }

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"
                ));

        // Calculate the selected month's date range
        LocalDate startDate = yearMonth.atDay(1);
        LocalDate endDate = yearMonth.atEndOfMonth();

        // Fetch only this user's expenses
        List<Expense> expenses =
                expenseRepository.findByUserAndExpenseDateBetween(
                        user, startDate, endDate
                );

        // Calculate total expenses
        BigDecimal total = expenses.stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Calculate transaction count
        long transactionCount = expenses.size();

        // Calculate average expense
        BigDecimal average = transactionCount == 0
                ? BigDecimal.ZERO
                : total.divide(
                        BigDecimal.valueOf(transactionCount),
                        2,
                        RoundingMode.HALF_UP
                );

        // Find highest expense
        BigDecimal highest = expenses.stream()
                .map(Expense::getAmount)
                .max(BigDecimal::compareTo)
                .orElse(BigDecimal.ZERO);

        // Calculate category-wise spending
        Map<String, BigDecimal> categoryBreakdown = new TreeMap<>();

        for (Expense expense : expenses) {
            categoryBreakdown.merge(
                    expense.getCategory(),
                    expense.getAmount(),
                    BigDecimal::add
            );
        }

        return new MonthlyAnalyticsResponse(
                yearMonth.toString(),
                total,
                transactionCount,
                average,
                highest,
                categoryBreakdown
        );
    }
}