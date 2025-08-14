package com.indianlibrary.management.SuperAdmin.SController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class SDashboardController {

    @GetMapping({"/sdashboard", "/"})
    public String shome() {
        return "superadmin/sdashboard";
    }
}
