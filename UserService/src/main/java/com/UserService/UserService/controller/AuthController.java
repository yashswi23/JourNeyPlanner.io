package com.UserService.UserService.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.UserService.UserService.model.AppUser;
import com.UserService.UserService.service.UserService;

@RestController
@RequestMapping("/users")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // Register
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AppUser user) {
        try {
            AppUser saved = userService.register(user);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    // Login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestParam String username,
                                   @RequestParam String password) {
        boolean success = userService.login(username, password);
        if (success) {
            return ResponseEntity.ok("✅ Login successful!");
        } else {
            return ResponseEntity.status(401).body("❌ Invalid credentials");
        }
    }
}
