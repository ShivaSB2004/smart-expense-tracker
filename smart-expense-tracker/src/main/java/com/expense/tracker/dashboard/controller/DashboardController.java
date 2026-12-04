
package com.expense.tracker.dashboard.controller;

import com.expense.tracker.dashboard.dto.DashboardResponse;
import com.expense.tracker.dashboard.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard(
            @RequestParam String month) {

        DashboardResponse response =
                dashboardService.getDashboard(month);

        return ResponseEntity.ok(response);
    }
}
