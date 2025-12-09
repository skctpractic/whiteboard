package com.examly.springapp.service;

import com.examly.springapp.model.Template;
import com.examly.springapp.repository.TemplateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TemplateService {

    @Autowired
    private TemplateRepository templateRepository;

    public Template saveTemplate(Template template) {
        return templateRepository.save(template);
    }

    public List<Template> getAllTemplates() {
        return templateRepository.findAll();
    }

    public Template getTemplate(Long id) {
        return templateRepository.findById(id).orElse(null);
    }

    public Template updateTemplate(Long id, Template updatedTemplate) {
        Template existing = templateRepository.findById(id).orElse(null);

        if (existing != null) {
            existing.setTemplateName(updatedTemplate.getTemplateName());
            existing.setDescription(updatedTemplate.getDescription());
            return templateRepository.save(existing);
        }
        return null;
    }

    public boolean deleteTemplate(Long id) {
        if (templateRepository.existsById(id)) {
            templateRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
