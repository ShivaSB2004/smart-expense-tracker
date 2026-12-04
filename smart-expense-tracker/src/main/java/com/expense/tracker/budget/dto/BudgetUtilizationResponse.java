package com.expense.tracker.budget.dto;

import java.math.BigDecimal;

public record BudgetUtilizationResponse(
        Long budgetId,
        String category,
        BigDecimal budgetAmount,
        BigDecimal spentAmount,
        BigDecimal remainingAmount,
        BigDecimal usagePercentage,
        String status
) {
}