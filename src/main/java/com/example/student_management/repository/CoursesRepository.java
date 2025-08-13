package com.example.student_management.repository;

//import com.example.entity.Courses;
import com.example.student_management.entity.courses;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CoursesRepository extends JpaRepository<courses, Integer> {
}

