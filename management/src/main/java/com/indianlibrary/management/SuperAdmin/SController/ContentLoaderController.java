package com.indianlibrary.management.SuperAdmin.SController;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class ContentLoaderController {

    @GetMapping("/loadContent")
    public String loadContent(@RequestParam String module,
                              @RequestParam String submodule,
                              Model model) {
        // Agar kuch data bhejna ho to model.addAttribute() use karo
        // Path ko Thymeleaf template ke relative return karna
        String viewPath = "superadmin/" + module + "/" + submodule;
        return viewPath; // e.g. sadmin/Dashboard/overview
    }
}
