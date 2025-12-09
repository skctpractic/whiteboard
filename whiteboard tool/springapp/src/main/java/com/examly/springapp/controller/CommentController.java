package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Comment;
import com.examly.springapp.service.CommentService;

import java.util.List;

@RestController
@RequestMapping("/api/whiteboards/{whiteboardId}/comments")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @PostMapping
    public Comment addComment(@PathVariable Long whiteboardId, @RequestBody Comment comment) {
        comment.setWhiteboardId(whiteboardId);
        return commentService.addComment(comment);
    }

    @GetMapping
    public List<Comment> getComments(@PathVariable Long whiteboardId) {
        return commentService.getComments(whiteboardId);
    }
}
