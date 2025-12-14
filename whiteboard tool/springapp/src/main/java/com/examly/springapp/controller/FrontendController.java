package com.examly.springapp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FrontendController {

    @GetMapping(value = {
            "/",
            "/login",
            "/register",
            "/dashboard",
            "/whiteboard/**"
    })
    public String forward() {
        return "forward:/index.html";
    }
}
