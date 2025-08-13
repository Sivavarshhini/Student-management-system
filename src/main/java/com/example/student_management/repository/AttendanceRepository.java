package com.example.student_management.repository;
import com.example.student_management.entity.attendance;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AttendanceRepository extends JpaRepository<attendance, Integer> {
}

