package com.expense.tracker.budget.controller;

import com.expense.tracker.budget.dto.BudgetRequest;
import com.expense.tracker.budget.dto.BudgetResponse;
import com.expense.tracker.budget.dto.BudgetUtilizationResponse;
import com.expense.tracker.budget.service.BudgetService;

import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // Create a new budget
    @PostMapping
    public ResponseEntity<BudgetResponse> createBudget(
            @Valid @RequestBody BudgetRequest request) {

        BudgetResponse response = budgetService.createBudget(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all budgets for the logged-in user
    @GetMapping
    public ResponseEntity<List<BudgetResponse>> getAllBudgets() {

        List<BudgetResponse> budgets = budgetService.getAllBudgets();

        return ResponseEntity.ok(budgets);
    }

    // Get budgets for a particular month
    @GetMapping("/month")
    public ResponseEntity<List<BudgetResponse>> getBudgetsByMonth(
            @RequestParam String month) {

        List<BudgetResponse> budgets =
                budgetService.getBudgetsByMonth(month);

        return ResponseEntity.ok(budgets);
    }

    // Update an existing budget
    @PutMapping("/{id}")
    public ResponseEntity<BudgetResponse> updateBudget(
            @PathVariable Long id,
            @Valid @RequestBody BudgetRequest request) {

        BudgetResponse response =
                budgetService.updateBudget(id, request);

        return ResponseEntity.ok(response);
    }

    // Delete an existing budget
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBudget(
            @PathVariable Long id) {

        budgetService.deleteBudget(id);

        return ResponseEntity.noContent().build();
    }

    // Get budget utilization for a selected month
@GetMapping("/utilization")
public ResponseEntity<List<BudgetUtilizationResponse>> getBudgetUtilization(
        @RequestParam String month) {

    List<BudgetUtilizationResponse> result =
            budgetService.getBudgetUtilization(month);

    return ResponseEntity.ok(result);
}
}