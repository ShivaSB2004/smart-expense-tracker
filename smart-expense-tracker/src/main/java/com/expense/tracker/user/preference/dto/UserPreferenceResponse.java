
package com.expense.tracker.user.preference.dto;

public record UserPreferenceResponse(

        Long id,
        String currency,
        String theme,
        boolean subscriptionReminders,
        boolean budgetAlerts,
        int reminderDaysBefore

) {
}
