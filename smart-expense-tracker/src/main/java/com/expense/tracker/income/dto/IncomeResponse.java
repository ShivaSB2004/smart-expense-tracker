
package com.expense.tracker.income.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record IncomeResponse(

        Long id,
        String source,
        BigDecimal amount,
        String description,
        LocalDate incomeDate,
        LocalDateTime createdAt

) {
}
