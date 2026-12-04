
package com.expense.tracker.subscription.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SubscriptionResponse(

    Long id,
    String name,
    String provider,
    BigDecimal amount,
    String billingCycle,
    LocalDate startDate,
    LocalDate nextRenewalDate,
    boolean active,
    LocalDateTime createdAt

) {}
