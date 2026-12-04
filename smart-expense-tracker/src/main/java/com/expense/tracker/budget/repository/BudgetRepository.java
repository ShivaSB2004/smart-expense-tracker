package com.expense.tracker.budget.repository;

import com.expense.tracker.budget.entity.Budget;
import com.expense.tracker.user.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByUser(User user);

    List<Budget> findByUserAndBudgetMonth(
            User user,
            String budgetMonth
    );

    Optional<Budget> findByIdAndUser(Long id, User user);

    boolean existsByUserAndCategoryAndBudgetMonth(
            User user,
            String category,
            String budgetMonth
    );
}