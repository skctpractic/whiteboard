package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Arrays;

@RestController
@RequestMapping("/api/workspaces/{workspaceId}/presence")
public class PresenceController {

    @GetMapping
    public List<String> getActiveUsers(@PathVariable Long workspaceId) {
        // Mock data – replace with real session tracking logic
        return Arrays.asList("user1@example.com", "user2@example.com");
    }
}
