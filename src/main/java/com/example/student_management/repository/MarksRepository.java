package com.example.student_management.repository;
import com.example.student_management.entity.marks;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarksRepository extends JpaRepository<marks, Integer> {
    List<marks> findByStudentId(int studentId);
}

