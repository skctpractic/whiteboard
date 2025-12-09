package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Whiteboard;
import com.examly.springapp.repository.WhiteboardRepository;

import java.util.List;
import java.util.Optional;

@Service
public class WhiteboardService {

    @Autowired
    private WhiteboardRepository whiteboardRepository;

    public Whiteboard createWhiteboard(Whiteboard whiteboard) {
        return whiteboardRepository.save(whiteboard);
    }

    public Page<Whiteboard> getWhiteboardsByWorkspace(Long workspaceId, int page, int size, String sortBy, String sortDir, String nameFilter) {
        Sort sort = sortDir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        if (nameFilter != null && !nameFilter.isEmpty()) {
            return whiteboardRepository.findByWorkspaceIdAndNameContainingIgnoreCase(workspaceId, nameFilter, pageable);
        }
        return whiteboardRepository.findByWorkspaceId(workspaceId, pageable);
    }

    public Optional<Whiteboard> getWhiteboard(Long id) {
        return whiteboardRepository.findById(id);
    }

    public Whiteboard updateWhiteboard(Long id, Whiteboard updatedWhiteboard) {
        Whiteboard whiteboard = whiteboardRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Whiteboard not found with id: " + id));

        whiteboard.setName(updatedWhiteboard.getName());
        whiteboard.setContent(updatedWhiteboard.getContent());
        return whiteboardRepository.save(whiteboard);
    }

    public void deleteWhiteboard(Long id) {
        whiteboardRepository.deleteById(id);
    }
}
