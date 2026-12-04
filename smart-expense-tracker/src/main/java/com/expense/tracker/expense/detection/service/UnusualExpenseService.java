
package com.expense.tracker.expense.detection.service;

import com.expense.tracker.expense.detection.dto.UnusualExpenseResponse;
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
import java.util.List;

@Service
public class UnusualExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public UnusualExpenseService(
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

    public List<UnusualExpenseResponse> detectUnusualExpenses() {

        User user = getCurrentUser();

        List<Expense> expenses = expenseRepository.findByUser(user);

        return expenses.stream()
                .filter(expense -> {

                    List<Expense> historicalExpenses = expenses.stream()
                            .filter(previous ->
                                    previous.getId() != null
                                    && !previous.getId().equals(expense.getId()))
                            .filter(previous ->
                                    previous.getExpenseDate()
                                            .isBefore(expense.getExpenseDate()))
                            .filter(previous ->
                                    previous.getCategory() != null
                                    && expense.getCategory() != null
                                    && previous.getCategory().trim()
                                            .equalsIgnoreCase(
                                                    expense.getCategory().trim()))
                            .toList();

                    if (historicalExpenses.size() < 3) {
                        return false;
                    }

                    BigDecimal total = historicalExpenses.stream()
                            .map(Expense::getAmount)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);

                    BigDecimal average = total.divide(
                            BigDecimal.valueOf(historicalExpenses.size()),
                            2,
                            RoundingMode.HALF_UP
                    );

                    BigDecimal threshold = average.multiply(
                            BigDecimal.valueOf(2));

                    return expense.getAmount().compareTo(threshold) > 0;
                })
                .map(expense -> {

                    List<Expense> historicalExpenses = expenses.stream()
                            .filter(previous ->
                                    previous.getExpenseDate()
                                            .isBefore(expense.getExpenseDate()))
                            .filter(previous ->
                                    previous.getCategory() != null
                                    && expense.getCategory() != null
                                    && previous.getCategory().trim()
                                            .equalsIgnoreCase(
                                                    expense.getCategory().trim()))
                            .toList();

                    BigDecimal total = historicalExpenses.stream()
                            .map(Expense::getAmount)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);

                    BigDecimal average = total.divide(
                            BigDecimal.valueOf(historicalExpenses.size()),
                            2,
                            RoundingMode.HALF_UP
                    );

                    BigDecimal threshold = average.multiply(
                            BigDecimal.valueOf(2));

                    BigDecimal excess = expense.getAmount()
                            .subtract(threshold);

                    return new UnusualExpenseResponse(
                            expense.getId(),
                            expense.getDescription(),
                            expense.getCategory(),
                            expense.getAmount(),
                            average,
                            threshold,
                            excess,
                            expense.getExpenseDate(),
                            "Unusual spending detected in "
                                    + expense.getCategory() + " category!"
                    );
                })
                .toList();
    }
}
 