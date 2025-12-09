package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Whiteboard;
import com.examly.springapp.service.WhiteboardService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api")
public class WhiteboardController {

    @Autowired
    private WhiteboardService whiteboardService;

    @PostMapping("/workspaces/{workspaceId}/whiteboards")
    public Whiteboard createWhiteboard(@PathVariable Long workspaceId, @RequestBody Whiteboard whiteboard) {
        whiteboard.setWorkspaceId(workspaceId);
        return whiteboardService.createWhiteboard(whiteboard);
    }

    @GetMapping("/workspaces/{workspaceId}/whiteboards")
    public Page<Whiteboard> getWhiteboards(
            @PathVariable Long workspaceId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(required = false) String nameFilter) {

        return whiteboardService.getWhiteboardsByWorkspace(workspaceId, page, size, sortBy, sortDir, nameFilter);
    }

    @GetMapping("/whiteboards/{id}")
    public Optional<Whiteboard> getWhiteboard(@PathVariable Long id) {
        return whiteboardService.getWhiteboard(id);
    }

    @PutMapping("/whiteboards/{id}")
    public Whiteboard updateWhiteboard(@PathVariable Long id, @RequestBody Whiteboard whiteboard) {
        return whiteboardService.updateWhiteboard(id, whiteboard);
    }

    @DeleteMapping("/whiteboards/{id}")
    public void deleteWhiteboard(@PathVariable Long id) {
        whiteboardService.deleteWhiteboard(id);
    }
}
