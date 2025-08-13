package com.example.student_management.repository;
import com.example.student_management.entity.role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<role, Integer> {
    Optional<role> findByTitle(String title);
}
