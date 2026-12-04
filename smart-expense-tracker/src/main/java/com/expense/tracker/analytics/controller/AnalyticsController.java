package com.expense.tracker.analytics.controller;

import com.expense.tracker.analytics.dto.MonthlyAnalyticsResponse;
import com.expense.tracker.analytics.service.AnalyticsService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/monthly")
    public MonthlyAnalyticsResponse getMonthlyAnalytics(
            @RequestParam String month) {

        return analyticsService.getMonthlyAnalytics(month);
    }
}