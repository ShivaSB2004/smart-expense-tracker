
package com.expense.tracker.user.preference.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record UserPreferenceRequest(

        @NotBlank(message = "Currency is required")
        @Pattern(
                regexp = "INR|USD|EUR",
                message = "Currency must be INR, USD, or EUR"
        )
        String currency,

        @NotBlank(message = "Theme is required")
        @Pattern(
                regexp = "LIGHT|DARK",
                message = "Theme must be LIGHT or DARK"
        )
        String theme,

        boolean subscriptionReminders,

        boolean budgetAlerts,

        @Min(value = 1, message = "Reminder must be at least 1 day")
        @Max(value = 30, message = "Reminder cannot exceed 30 days")
        int reminderDaysBefore

) {
}
