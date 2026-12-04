
package com.expense.tracker.expense.repository;

import com.expense.tracker.expense.entity.Expense;
import com.expense.tracker.user.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


import java.time.LocalDate;

import java.util.List;

@Repository
public interface ExpenseRepository
        extends JpaRepository<Expense, Long> {

    // Find all expenses belonging to a particular user
    List<Expense> findByUser(User user);

    // Find expenses by user and category
    List<Expense> findByUserAndCategory(
            User user, String category);


long countByUserAndExpenseDateBetween(
        User user,
        LocalDate startDate,
        LocalDate endDate
);

List<Expense> findByUserAndExpenseDateBetween(
        User user,
        LocalDate startDate,
        LocalDate endDate
);
}
