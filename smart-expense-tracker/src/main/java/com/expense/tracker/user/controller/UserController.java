package com.expense.tracker.user.controller;

import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.expense.tracker.user.dto.LoginRequest;

import com.expense.tracker.user.dto.ProfileResponse;
import com.expense.tracker.user.dto.ProfileUpdateRequest;
import jakarta.validation.Valid;

import com.expense.tracker.user.dto.ChangePasswordRequest;

import com.expense.tracker.user.dto.RegisterResponse;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

   @PostMapping("/register")
public ResponseEntity<RegisterResponse> registerUser(
        @RequestBody User user) {

    User savedUser = userService.registerUser(user);

    RegisterResponse response = new RegisterResponse(
            savedUser.getId(),
            savedUser.getName(),
            savedUser.getEmail()
    );

    return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(response);
}
    @PostMapping("/login")
public ResponseEntity<String> login(
        @RequestBody LoginRequest loginRequest) {

    String token = userService.login(loginRequest);

    return ResponseEntity.ok(token);
}

    // Get logged-in user's profile
    @GetMapping("/profile")
    public ResponseEntity<ProfileResponse> getProfile(
            org.springframework.security.core.Authentication authentication) {

        ProfileResponse response =
                userService.getProfile(authentication.getName());

        return ResponseEntity.ok(response);
    }

    // Update logged-in user's profile
    @PutMapping("/profile")
    public ResponseEntity<ProfileResponse> updateProfile(
            org.springframework.security.core.Authentication authentication,
            @Valid @RequestBody ProfileUpdateRequest request) {

        ProfileResponse response =
                userService.updateProfile(
                        authentication.getName(),
                        request
                );

        return ResponseEntity.ok(response);
    }

    // Change logged-in user's password
    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(
            org.springframework.security.core.Authentication authentication,
            @Valid @RequestBody ChangePasswordRequest request) {

        userService.changePassword(
                authentication.getName(),
                request
        );

        return ResponseEntity.ok(
                "Password changed successfully"
        );
    }

}