package com.examly.springapp.controller;

import com.examly.springapp.model.LoginRequest;
import com.examly.springapp.model.RegisterRequest;
import com.examly.springapp.model.UserResponse;
import com.examly.springapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    // REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        UserResponse response = userService.register(request);

        if (response == null) {
            return ResponseEntity.status(400).body("Email already exists.");
        }

        return ResponseEntity.ok(response);
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        UserResponse response = userService.login(request);

        if (response == null) {
            return ResponseEntity.status(401).body("Invalid email or password.");
        }

        return ResponseEntity.ok(response);
    }
}
