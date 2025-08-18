package com.indianlibrary.management.SuperAdmin.SRepository;

import com.indianlibrary.management.SuperAdmin.SModel.Library;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LibraryRepository extends JpaRepository<Library, Long> {
}
