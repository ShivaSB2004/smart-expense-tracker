
package com.expense.tracker.subscription.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public record SubscriptionRequest(

    @NotBlank(message = "Subscription name is required")
    @Size(max = 100, message = "Name cannot exceed 100 characters")
    String name,

    @Size(max = 100, message = "Provider cannot exceed 100 characters")
    String provider,

    @NotNull(message = "Subscription amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than zero")
    BigDecimal amount,

    @NotBlank(message = "Billing cycle is required")
    @Pattern(
        regexp = "MONTHLY|QUARTERLY|YEARLY",
        message = "Billing cycle must be MONTHLY, QUARTERLY or YEARLY"
    )
    String billingCycle,

    @NotNull(message = "Start date is required")
    LocalDate startDate,

    @NotNull(message = "Next renewal date is required")
    LocalDate nextRenewalDate,

    boolean active

) {}
