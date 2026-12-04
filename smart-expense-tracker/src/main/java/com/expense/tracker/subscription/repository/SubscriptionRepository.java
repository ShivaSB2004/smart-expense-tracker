
package com.expense.tracker.subscription.repository;

import com.expense.tracker.subscription.entity.Subscription;
import com.expense.tracker.user.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface SubscriptionRepository
        extends JpaRepository<Subscription, Long> {

    // Get all subscriptions belonging to a user
    List<Subscription> findByUser(User user);

    // Get active subscriptions belonging to a user
    List<Subscription> findByUserAndActiveTrue(User user);

    // Find a subscription by ID and owner
    Optional<Subscription> findByIdAndUser(Long id, User user);

    // Find subscriptions renewing within a date range
    List<Subscription> findByUserAndActiveTrueAndNextRenewalDateBetween(
            User user,
            LocalDate startDate,
            LocalDate endDate
    );

    // Get subscriptions by billing cycle
    List<Subscription> findByUserAndBillingCycle(
            User user,
            String billingCycle
    );
}
