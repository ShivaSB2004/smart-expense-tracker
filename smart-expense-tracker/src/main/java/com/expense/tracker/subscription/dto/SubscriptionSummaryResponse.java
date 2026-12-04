
package com.expense.tracker.subscription.dto;

import java.math.BigDecimal;

public record SubscriptionSummaryResponse(
        long activeSubscriptions,
        BigDecimal monthlySubscriptionCost
) {}
