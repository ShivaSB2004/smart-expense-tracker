
package com.expense.tracker.subscription.controller;

import com.expense.tracker.subscription.dto.SubscriptionRequest;
import com.expense.tracker.subscription.dto.SubscriptionResponse;
import com.expense.tracker.subscription.service.SubscriptionService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.expense.tracker.subscription.dto.SubscriptionSummaryResponse;

import java.util.List;

@RestController
@RequestMapping("/api/subscriptions")
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    public SubscriptionController(SubscriptionService subscriptionService) {
        this.subscriptionService = subscriptionService;
    }

    // Create subscription
    @PostMapping
    public ResponseEntity<SubscriptionResponse> createSubscription(
            @Valid @RequestBody SubscriptionRequest request) {

        SubscriptionResponse response =
                subscriptionService.createSubscription(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all subscriptions
    @GetMapping
    public ResponseEntity<List<SubscriptionResponse>> getAllSubscriptions() {

        return ResponseEntity.ok(
                subscriptionService.getAllSubscriptions());
    }

    // Get active subscriptions
    @GetMapping("/active")
    public ResponseEntity<List<SubscriptionResponse>> getActiveSubscriptions() {

        return ResponseEntity.ok(
                subscriptionService.getActiveSubscriptions());
    }

    // Update subscription
    @PutMapping("/{id}")
    public ResponseEntity<SubscriptionResponse> updateSubscription(
            @PathVariable Long id,
            @Valid @RequestBody SubscriptionRequest request) {

        return ResponseEntity.ok(
                subscriptionService.updateSubscription(id, request));
    }

    // Delete subscription
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubscription(
            @PathVariable Long id) {

        subscriptionService.deleteSubscription(id);

        return ResponseEntity.noContent().build();
    }

    
@GetMapping("/upcoming")
public ResponseEntity<List<SubscriptionResponse>> getUpcomingRenewals(
        @RequestParam(defaultValue = "7") int days) {

    return ResponseEntity.ok(
            subscriptionService.getUpcomingRenewals(days)
    );
}


@GetMapping("/summary")
public ResponseEntity<SubscriptionSummaryResponse> getSubscriptionSummary() {

    return ResponseEntity.ok(
            subscriptionService.getSubscriptionSummary()
    );
}


}
