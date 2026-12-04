
package com.expense.tracker.user.preference.controller;

import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;
import com.expense.tracker.user.preference.dto.UserPreferenceRequest;
import com.expense.tracker.user.preference.dto.UserPreferenceResponse;
import com.expense.tracker.user.preference.service.UserPreferenceService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/preferences")
public class UserPreferenceController {

    private final UserPreferenceService preferenceService;
    private final UserRepository userRepository;

    public UserPreferenceController(
            UserPreferenceService preferenceService,
            UserRepository userRepository) {

        this.preferenceService = preferenceService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<UserPreferenceResponse> getPreferences(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return ResponseEntity.ok(
                preferenceService.getPreferences(user.getId())
        );
    }

    @PutMapping
    public ResponseEntity<UserPreferenceResponse> updatePreferences(
            Authentication authentication,
            @Valid @RequestBody UserPreferenceRequest request) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return ResponseEntity.ok(
                preferenceService.updatePreferences(
                        user.getId(), request)
        );
    }
}
