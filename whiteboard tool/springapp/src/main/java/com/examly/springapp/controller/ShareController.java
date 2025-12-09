package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/whiteboards/{whiteboardId}/share")
public class ShareController {

    @PostMapping
    public Map<String, String> shareWhiteboard(@PathVariable Long whiteboardId, @RequestBody Map<String, String> request) {
        String email = request.get("email");
        Map<String, String> response = new HashMap<>();
        response.put("message", "Whiteboard " + whiteboardId + " shared with " + email);
        return response;
    }
}
