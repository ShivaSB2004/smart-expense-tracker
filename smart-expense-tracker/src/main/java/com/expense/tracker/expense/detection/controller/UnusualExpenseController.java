
package com.expense.tracker.expense.detection.controller;

import com.expense.tracker.expense.detection.dto.UnusualExpenseResponse;
import com.expense.tracker.expense.detection.service.UnusualExpenseService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expense-detection")
public class UnusualExpenseController {

    private final UnusualExpenseService unusualExpenseService;

    public UnusualExpenseController(
            UnusualExpenseService unusualExpenseService) {
        this.unusualExpenseService = unusualExpenseService;
    }

    @GetMapping("/unusual")
    public ResponseEntity<List<UnusualExpenseResponse>>
            detectUnusualExpenses() {

        return ResponseEntity.ok(
                unusualExpenseService.detectUnusualExpenses()
        );
    }
}
