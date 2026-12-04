package com.expense.tracker.analytics.dto;

import java.math.BigDecimal;
import java.util.Map;

public record MonthlyAnalyticsResponse(
        String month,
        BigDecimal totalExpenses,
        long totalTransactions,
        BigDecimal averageExpense,
        BigDecimal highestExpense,
        Map<String, BigDecimal> categoryBreakdown
) {
}