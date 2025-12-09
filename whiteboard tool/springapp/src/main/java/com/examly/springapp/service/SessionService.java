package com.examly.springapp.service;

import com.examly.springapp.model.Session;
import com.examly.springapp.repository.SessionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SessionService {

    private final SessionRepository repo;

    public SessionService(SessionRepository repo) {
        this.repo = repo;
    }

    public List<Session> getAllSessions() {
        return repo.findAll();
    }

    public Session createSession(Session session) {
        return repo.save(session);
    }

    public Session getSessionById(Long id) {
        return repo.findById(id).orElse(null);
    }
}
