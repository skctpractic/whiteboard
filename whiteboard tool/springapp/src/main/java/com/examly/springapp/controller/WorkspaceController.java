package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Workspace;
import com.examly.springapp.service.WorkspaceService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/workspaces")
public class WorkspaceController {

    @Autowired
    private WorkspaceService workspaceService;

    // Create a workspace
    @PostMapping
    public Workspace createWorkspace(@RequestBody Workspace workspace) {
        if (workspace.getOwnerId() == null) {
            throw new RuntimeException("ownerId is required to create a workspace");
        }
        return workspaceService.createWorkspace(workspace);
    }

    // Get all workspaces for a user
    @GetMapping
    public List<Workspace> getWorkspaces(@RequestParam Long ownerId) {
        return workspaceService.getWorkspacesByOwner(ownerId);
    }

    // Get workspace by id
    @GetMapping("/{id}")
    public Optional<Workspace> getWorkspace(@PathVariable Long id) {
        return workspaceService.getWorkspace(id);
    }

    // Update workspace
    @PutMapping("/{id}")
    public Workspace updateWorkspace(@PathVariable Long id, @RequestBody Workspace workspace) {
        return workspaceService.updateWorkspace(id, workspace);
    }

    // Delete workspace
    @DeleteMapping("/{id}")
    public void deleteWorkspace(@PathVariable Long id) {
        workspaceService.deleteWorkspace(id);
    }
}
