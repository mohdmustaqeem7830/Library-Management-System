package com.indianlibrary.management.SuperAdmin.SService;

import com.indianlibrary.management.SuperAdmin.SModel.Library;
import com.indianlibrary.management.SuperAdmin.SRepository.LibraryRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LibraryService {

    private final LibraryRepository libraryRepository;

    public LibraryService(LibraryRepository libraryRepository) {
        this.libraryRepository = libraryRepository;
    }

    public Library saveLibrary(Library library) {
        return libraryRepository.save(library);
    }

    public List<Library> getAllLibraries() {
        return libraryRepository.findAll();
    }
}
