package com.indianlibrary.management.SuperAdmin.SController;
import com.indianlibrary.management.SuperAdmin.SModel.Library;
import com.indianlibrary.management.SuperAdmin.SService.LibraryService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;


@Controller
public class SDashboardController {

    private final LibraryService libraryService;

    public SDashboardController(LibraryService libraryService) {
        this.libraryService = libraryService;
    }


    @GetMapping({"/sdashboard", "/"})
    public String shome() {
        return "superadmin/sdashboard";
    }



    @PostMapping("/library/save")
    public String saveLibrary(@ModelAttribute("library") Library library) {
        libraryService.saveLibrary(library);
        return "superadmin/sdashboard";
    }
}
