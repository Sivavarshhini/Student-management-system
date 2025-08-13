package com.example.student_management.repository;

import com.example.student_management.entity.enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollmentRepository extends JpaRepository<enrollment, Integer> {
}
