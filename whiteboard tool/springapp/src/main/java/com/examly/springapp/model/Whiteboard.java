package com.examly.springapp.model;

import javax.persistence.*;

@Entity
@Table(name = "whiteboards")
public class Whiteboard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;       // expected by service: getName()
    private String content;    // expected by service: getContent()

    private Long workspaceId;  // expected by controller: setWorkspaceId()

    public Whiteboard() {}

    public Whiteboard(String name, String content, Long workspaceId) {
        this.name = name;
        this.content = content;
        this.workspaceId = workspaceId;
    }

    public Long getId() { return id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public Long getWorkspaceId() { return workspaceId; }
    public void setWorkspaceId(Long workspaceId) { this.workspaceId = workspaceId; }
}
