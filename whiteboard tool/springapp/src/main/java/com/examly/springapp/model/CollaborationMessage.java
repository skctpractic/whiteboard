package com.examly.springapp.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CollaborationMessage {
    private String workspaceId;   // ID of the workspace
    private String userId;        // ID of the user sending the message
    private String action;        // Action type e.g., DRAW, ERASE
    private String tool;          // Tool being used e.g., PEN, ERASER
    private String color;         // Color used in drawing
    private String data;          // Encoded drawing data or instructions
    private Long timestamp;       // Time of the action
}
