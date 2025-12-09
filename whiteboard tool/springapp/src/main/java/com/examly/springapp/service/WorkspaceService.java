package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Workspace;
import com.examly.springapp.repository.WorkspaceRepository;

import java.util.List;
import java.util.Optional;

@Service
public class WorkspaceService {

    @Autowired
    private WorkspaceRepository workspaceRepository;

    // Create a new workspace
    public Workspace createWorkspace(Workspace workspace) {
        if (workspace.getOwnerId() == null) {
            throw new RuntimeException("ownerId cannot be null");
        }
        return workspaceRepository.save(workspace);
    }

    // Get all workspaces for a user
    public List<Workspace> getWorkspacesByOwner(Long ownerId) {
        return workspaceRepository.findByOwnerId(ownerId);
    }

    // Get workspace by id
    public Optional<Workspace> getWorkspace(Long id) {
        return workspaceRepository.findById(id);
    }

    // Update workspace
    public Workspace updateWorkspace(Long id, Workspace updatedWorkspace) {
        Workspace workspace = workspaceRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Workspace not found with id: " + id));

        workspace.setName(updatedWorkspace.getName());
        workspace.setDescription(updatedWorkspace.getDescription());
        workspace.setOwnerId(updatedWorkspace.getOwnerId());  // ✅ FIXED

        return workspaceRepository.save(workspace);
    }

    // Delete workspace
    public void deleteWorkspace(Long id) {
        workspaceRepository.deleteById(id);
    }
}
