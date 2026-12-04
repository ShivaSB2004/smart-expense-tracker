package com.expense.tracker.budget.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record BudgetRequest(

        @NotBlank(message = "Category is required")
        @Size(max = 100, message = "Category cannot exceed 100 characters")
        String category,

        @NotNull(message = "Budget amount is required")
        @Positive(message = "Budget amount must be greater than zero")
        BigDecimal amount,

        @NotBlank(message = "Budget month is required")
        @Pattern(
                regexp = "^\\d{4}-(0[1-9]|1[0-2])$",
                message = "Budget month must use YYYY-MM format, for example 2026-10"
        )
        String budgetMonth
) {
}