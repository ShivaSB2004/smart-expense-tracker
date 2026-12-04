
package com.expense.tracker.expense.detection.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record UnusualExpenseResponse(

        Long expenseId,

        String description,

        String category,

        BigDecimal amount,

        BigDecimal historicalAverage,

        BigDecimal thresholdAmount,

        BigDecimal excessAmount,

        LocalDate expenseDate,

        String alertMessage

) {}
