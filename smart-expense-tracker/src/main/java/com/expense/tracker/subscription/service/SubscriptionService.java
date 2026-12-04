
package com.expense.tracker.subscription.service;

import com.expense.tracker.subscription.dto.SubscriptionRequest;
import com.expense.tracker.subscription.dto.SubscriptionResponse;
import com.expense.tracker.subscription.dto.SubscriptionSummaryResponse;
import com.expense.tracker.subscription.entity.Subscription;
import com.expense.tracker.subscription.repository.SubscriptionRepository;
import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;

import java.math.BigDecimal;
import java.math.RoundingMode;



import java.util.List;

@Service
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final UserRepository userRepository;

    public SubscriptionService(
            SubscriptionRepository subscriptionRepository,
            UserRepository userRepository) {
        this.subscriptionRepository = subscriptionRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));
    }

    private SubscriptionResponse mapToResponse(Subscription subscription) {
        return new SubscriptionResponse(
                subscription.getId(),
                subscription.getName(),
                subscription.getProvider(),
                subscription.getAmount(),
                subscription.getBillingCycle(),
                subscription.getStartDate(),
                subscription.getNextRenewalDate(),
                subscription.isActive(),
                subscription.getCreatedAt()
        );
    }

    public SubscriptionResponse createSubscription(SubscriptionRequest request) {

        User user = getCurrentUser();

        if (request.nextRenewalDate().isBefore(request.startDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Next renewal date cannot be before start date");
        }

        Subscription subscription = new Subscription();

        subscription.setName(request.name());
        subscription.setProvider(request.provider());
        subscription.setAmount(request.amount());
        subscription.setBillingCycle(request.billingCycle());
        subscription.setStartDate(request.startDate());
        subscription.setNextRenewalDate(request.nextRenewalDate());
        subscription.setActive(request.active());
        subscription.setUser(user);

        Subscription saved = subscriptionRepository.save(subscription);

        return mapToResponse(saved);
    }

    public List<SubscriptionResponse> getAllSubscriptions() {

        User user = getCurrentUser();

        return subscriptionRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<SubscriptionResponse> getActiveSubscriptions() {

        User user = getCurrentUser();

        return subscriptionRepository.findByUserAndActiveTrue(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public SubscriptionResponse updateSubscription(
            Long id, SubscriptionRequest request) {

        User user = getCurrentUser();

        Subscription subscription = subscriptionRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Subscription not found"));

        if (request.nextRenewalDate().isBefore(request.startDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Next renewal date cannot be before start date");
        }

        subscription.setName(request.name());
        subscription.setProvider(request.provider());
        subscription.setAmount(request.amount());
        subscription.setBillingCycle(request.billingCycle());
        subscription.setStartDate(request.startDate());
        subscription.setNextRenewalDate(request.nextRenewalDate());
        subscription.setActive(request.active());

        Subscription updated = subscriptionRepository.save(subscription);

        return mapToResponse(updated);
    }

    public void deleteSubscription(Long id) {

        User user = getCurrentUser();

        Subscription subscription = subscriptionRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Subscription not found"));

        subscriptionRepository.delete(subscription);
    }

    
public List<SubscriptionResponse> getUpcomingRenewals(int days) {

    if (days < 1 || days > 365) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Days must be between 1 and 365"
        );
    }

    User user = getCurrentUser();

    LocalDate today = LocalDate.now();
    LocalDate endDate = today.plusDays(days);

    return subscriptionRepository
            .findByUserAndActiveTrueAndNextRenewalDateBetween(
                    user, today, endDate)
            .stream()
            .map(this::mapToResponse)
            .toList();
}


public SubscriptionSummaryResponse getSubscriptionSummary() {

    User user = getCurrentUser();

    List<Subscription> subscriptions =
            subscriptionRepository.findByUserAndActiveTrue(user);

    BigDecimal monthlyCost = BigDecimal.ZERO;

    for (Subscription subscription : subscriptions) {

        BigDecimal amount = subscription.getAmount();
        BigDecimal monthlyEquivalent;

        switch (subscription.getBillingCycle()) {

            case "MONTHLY":
                monthlyEquivalent = amount;
                break;

            case "QUARTERLY":
                monthlyEquivalent = amount.divide(
                        BigDecimal.valueOf(3),
                        2,
                        RoundingMode.HALF_UP
                );
                break;

            case "YEARLY":
                monthlyEquivalent = amount.divide(
                        BigDecimal.valueOf(12),
                        2,
                        RoundingMode.HALF_UP
                );
                break;

            default:
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid billing cycle"
                );
        }

        monthlyCost = monthlyCost.add(monthlyEquivalent);
    }

    monthlyCost = monthlyCost.setScale(2, RoundingMode.HALF_UP);

    return new SubscriptionSummaryResponse(
            subscriptions.size(),
            monthlyCost
    );
}


}
