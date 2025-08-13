package com.example.student_management.repository;

import com.example.student_management.entity.dept;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DeptRepository extends JpaRepository<dept, Integer> {
    Optional<dept> findByName(String name);
}
