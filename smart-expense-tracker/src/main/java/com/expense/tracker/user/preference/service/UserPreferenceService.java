
package com.expense.tracker.user.preference.service;

import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.preference.dto.UserPreferenceRequest;
import com.expense.tracker.user.preference.dto.UserPreferenceResponse;
import com.expense.tracker.user.preference.entity.UserPreference;
import com.expense.tracker.user.preference.repository.UserPreferenceRepository;
import com.expense.tracker.user.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserPreferenceService {

    private final UserPreferenceRepository preferenceRepository;
    private final UserRepository userRepository;

    public UserPreferenceService(
            UserPreferenceRepository preferenceRepository,
            UserRepository userRepository) {

        this.preferenceRepository = preferenceRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public UserPreferenceResponse getPreferences(Long userId) {

        UserPreference preference = preferenceRepository
                .findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() ->
                                    new IllegalArgumentException("User not found"));

                    UserPreference newPreference = new UserPreference(user);

                    return preferenceRepository.save(newPreference);
                });

        return mapToResponse(preference);
    }

    @Transactional
    public UserPreferenceResponse updatePreferences(
            Long userId,
            UserPreferenceRequest request) {

        UserPreference preference = preferenceRepository
                .findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() ->
                                    new IllegalArgumentException("User not found"));

                    return new UserPreference(user);
                });

        preference.setCurrency(request.currency());
        preference.setTheme(request.theme());
        preference.setSubscriptionReminders(
                request.subscriptionReminders());
        preference.setBudgetAlerts(request.budgetAlerts());
        preference.setReminderDaysBefore(request.reminderDaysBefore());

        UserPreference savedPreference =
                preferenceRepository.save(preference);

        return mapToResponse(savedPreference);
    }

    private UserPreferenceResponse mapToResponse(
            UserPreference preference) {

        return new UserPreferenceResponse(
                preference.getId(),
                preference.getCurrency(),
                preference.getTheme(),
                preference.isSubscriptionReminders(),
                preference.isBudgetAlerts(),
                preference.getReminderDaysBefore()
        );
    }
}
