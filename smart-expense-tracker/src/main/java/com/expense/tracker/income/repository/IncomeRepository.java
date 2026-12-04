
package com.expense.tracker.income.repository;

import com.expense.tracker.income.entity.Income;
import com.expense.tracker.user.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface IncomeRepository extends JpaRepository<Income, Long> {

    List<Income> findByUser(User user);

    List<Income> findByUserAndIncomeDateBetween(
            User user,
            LocalDate startDate,
            LocalDate endDate
    );

    Optional<Income> findByIdAndUser(Long id, User user);
}
