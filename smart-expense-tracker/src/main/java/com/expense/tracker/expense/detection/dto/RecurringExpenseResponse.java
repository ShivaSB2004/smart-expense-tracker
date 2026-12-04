
package com.expense.tracker.expense.detection.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record RecurringExpenseResponse(

        String description,

        String category,

        BigDecimal amount,

        int occurrenceCount,

        List<LocalDate> transactionDates,

        String frequency,

        BigDecimal estimatedMonthlyCost

) {}
