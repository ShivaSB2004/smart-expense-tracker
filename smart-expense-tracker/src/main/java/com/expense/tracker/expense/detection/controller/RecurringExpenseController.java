
package com.expense.tracker.expense.detection.controller;

import com.expense.tracker.expense.detection.dto.RecurringExpenseResponse;
import com.expense.tracker.expense.detection.service.RecurringExpenseService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expense-detection")
public class RecurringExpenseController {

    private final RecurringExpenseService recurringExpenseService;

    public RecurringExpenseController(
            RecurringExpenseService recurringExpenseService) {
        this.recurringExpenseService = recurringExpenseService;
    }

    @GetMapping("/recurring")
    public ResponseEntity<List<RecurringExpenseResponse>>
            detectRecurringExpenses() {

        return ResponseEntity.ok(
                recurringExpenseService.detectRecurringExpenses()
        );
    }
}
