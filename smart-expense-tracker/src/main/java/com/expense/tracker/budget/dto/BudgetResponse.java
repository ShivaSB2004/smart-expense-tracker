package com.expense.tracker.budget.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record BudgetResponse(
        Long id,
        String category,
        BigDecimal amount,
        String budgetMonth,
        LocalDateTime createdAt
) {
}