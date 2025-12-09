package com.examly.springapp.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.Whiteboard;

@Repository
public interface WhiteboardRepository extends JpaRepository<Whiteboard, Long> {
    Page<Whiteboard> findByWorkspaceId(Long workspaceId, Pageable pageable);

    Page<Whiteboard> findByWorkspaceIdAndNameContainingIgnoreCase(Long workspaceId, String name, Pageable pageable);
}
