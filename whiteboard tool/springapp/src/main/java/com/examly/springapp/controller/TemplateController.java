package com.examly.springapp.controller;

import com.examly.springapp.model.Template;
import com.examly.springapp.service.TemplateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/templates")
public class TemplateController {

    @Autowired
    private TemplateService templateService;

    @PostMapping
    public Template createTemplate(@RequestBody Template template) {
        return templateService.saveTemplate(template);
    }

    @GetMapping("/{id}")
    public Template getTemplate(@PathVariable Long id) {
        return templateService.getTemplate(id);
    }
}
