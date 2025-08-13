package com.example.student_management.repository;

import com.example.student_management.entity.student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<student, Integer> {
    List<student> findByRoleId(int roleId);
}
