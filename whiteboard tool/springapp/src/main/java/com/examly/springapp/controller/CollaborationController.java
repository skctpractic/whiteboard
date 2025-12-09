package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.CollaborationMessage;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/collaboration")
public class CollaborationController {

    private List<CollaborationMessage> messageStore = new ArrayList<>();

    @PostMapping("/draw")
    public CollaborationMessage handleDrawing(@RequestBody CollaborationMessage message) {
        // Store the message or apply conflict resolution if needed
        messageStore.add(message);
        System.out.println("Received drawing action: " + message);
        return message; // Respond back with the same message
    }

    @GetMapping("/draw")
    public List<CollaborationMessage> getAllMessages() {
        // Return all stored drawing actions
        return messageStore;
    }
}
