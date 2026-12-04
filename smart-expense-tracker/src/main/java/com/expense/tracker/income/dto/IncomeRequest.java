
package com.expense.tracker.income.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public record IncomeRequest(

        @NotBlank(message = "Income source is required")
        @Size(max = 100, message = "Source cannot exceed 100 characters")
        String source,

        @NotNull(message = "Income amount is required")
        @Positive(message = "Income amount must be greater than zero")
        BigDecimal amount,

        @Size(max = 255, message = "Description cannot exceed 255 characters")
        String description,

        @NotNull(message = "Income date is required")
        LocalDate incomeDate

) {
}
