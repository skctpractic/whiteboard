package com.examly.springapp.controller;

import com.examly.springapp.model.Session;
import com.examly.springapp.repository.SessionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "*")
public class SessionController {

    @Autowired
    private SessionRepository repo;

    // CREATE SESSION
    @PostMapping
    public ResponseEntity<?> createSession(@RequestBody Map<String, String> body) {

        String name = body.get("sessionName");

        if (name == null || name.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Session name required"));
        }

        Session session = new Session(name);
        repo.save(session);

        return ResponseEntity.ok(Map.of(
                "id", session.getId(),
                "sessionName", session.getSessionName()
        ));
    }

    // GET ALL SESSIONS
    @GetMapping
    public List<Session> getAllSessions() {
        return repo.findAll();
    }
}
