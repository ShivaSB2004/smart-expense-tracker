
package com.expense.tracker.expense.service;

import com.expense.tracker.expense.dto.ExpenseRequest;
import com.expense.tracker.expense.dto.ExpenseResponse;
import com.expense.tracker.expense.entity.Expense;
import com.expense.tracker.expense.repository.ExpenseRepository;
import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public ExpenseService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {

        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    private User getAuthenticatedUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                authentication.getPrincipal() == null ||
                "anonymousUser".equals(authentication.getPrincipal())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authentication required"
            );
        }

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Authenticated user not found"
                ));
    }

    private ExpenseResponse convertToResponse(Expense expense) {

        return new ExpenseResponse(
                expense.getId(),
                expense.getAmount(),
                expense.getCategory(),
                expense.getDescription(),
                expense.getExpenseDate()
        );
    }

    @Transactional
    public ExpenseResponse addExpense(ExpenseRequest request) {

        User user = getAuthenticatedUser();

        Expense expense = new Expense();

        expense.setAmount(request.amount());
        expense.setCategory(request.category());
        expense.setDescription(request.description());
        expense.setExpenseDate(request.expenseDate());
        expense.setUser(user);

        Expense savedExpense = expenseRepository.save(expense);

        return convertToResponse(savedExpense);
    }

    @Transactional(readOnly = true)
    public List<ExpenseResponse> getMyExpenses() {

        User user = getAuthenticatedUser();

        return expenseRepository.findByUser(user)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ExpenseResponse> getMyExpensesByCategory(
            String category) {

        User user = getAuthenticatedUser();

        return expenseRepository
                .findByUserAndCategory(user, category)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional
    public ExpenseResponse updateExpense(
            Long id, ExpenseRequest request) {

        User user = getAuthenticatedUser();

        Expense existing = expenseRepository.findById(id)
                .filter(expense -> expense.getUser().getId()
                        .equals(user.getId()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Expense not found"
                ));

        existing.setAmount(request.amount());
        existing.setCategory(request.category());
        existing.setDescription(request.description());
        existing.setExpenseDate(request.expenseDate());

        return convertToResponse(existing);
    }

    @Transactional
    public void deleteExpense(Long id) {

        User user = getAuthenticatedUser();

        Expense existing = expenseRepository.findById(id)
                .filter(expense -> expense.getUser().getId()
                        .equals(user.getId()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Expense not found"
                ));

        expenseRepository.delete(existing);
    }
}
