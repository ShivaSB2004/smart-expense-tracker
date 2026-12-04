package com.expense.tracker.income.controller;

import com.expense.tracker.income.dto.IncomeRequest;
import com.expense.tracker.income.dto.IncomeResponse;
import com.expense.tracker.income.service.IncomeService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incomes")
public class IncomeController {

    private final IncomeService incomeService;

    public IncomeController(IncomeService incomeService) {
        this.incomeService = incomeService;
    }

    // Add income
    @PostMapping
    public ResponseEntity<IncomeResponse> createIncome(
            @Valid @RequestBody IncomeRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(incomeService.createIncome(request));
    }

    // Get all income records
    @GetMapping
    public ResponseEntity<List<IncomeResponse>> getAllIncome() {
        return ResponseEntity.ok(incomeService.getAllIncome());
    }

    // Get income by month
    @GetMapping("/month")
    public ResponseEntity<List<IncomeResponse>> getIncomeByMonth(
            @RequestParam String month) {

        return ResponseEntity.ok(
                incomeService.getIncomeByMonth(month));
    }

    // Update income
    @PutMapping("/{id}")
    public ResponseEntity<IncomeResponse> updateIncome(
            @PathVariable Long id,
            @Valid @RequestBody IncomeRequest request) {

        return ResponseEntity.ok(
                incomeService.updateIncome(id, request));
    }

    // Delete income
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIncome(@PathVariable Long id) {

        incomeService.deleteIncome(id);

        return ResponseEntity.noContent().build();
    }
}