
package com.expense.tracker.dashboard.dto;

import com.expense.tracker.expense.detection.dto.RecurringExpenseResponse;
import com.expense.tracker.expense.detection.dto.UnusualExpenseResponse;
import com.expense.tracker.subscription.dto.SubscriptionResponse;
import com.expense.tracker.subscription.dto.SubscriptionSummaryResponse;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public record DashboardResponse(

        String month,

        BigDecimal totalIncome,
        BigDecimal totalExpenses,
        BigDecimal savings,
        BigDecimal savingsPercentage,

        long totalTransactions,
        BigDecimal averageExpense,

        BigDecimal totalBudget,
        BigDecimal remainingBudget,

        Map<String, BigDecimal> categoryBreakdown,
        Map<String, BigDecimal> incomeSourceBreakdown,

        List<String> alerts,

        // Smart insights
        SubscriptionSummaryResponse subscriptionSummary,

        List<SubscriptionResponse> upcomingRenewals,

        List<RecurringExpenseResponse> recurringExpenses,

        List<UnusualExpenseResponse> unusualExpenses

) {}
