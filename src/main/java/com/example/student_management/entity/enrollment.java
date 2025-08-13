package com.example.student_management.entity;

import jakarta.persistence.*;
@Entity
@Table(name = "enrollment")
public class enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many enrollments can be linked to one student
    @ManyToOne
    @JoinColumn(name = "student_id")
    private student student;

    // Many enrollments can be linked to one course
    @ManyToOne
    @JoinColumn(name = "course_id")
    private courses course;

    private String status;

    public enrollment() {}

    public enrollment(student student, courses course, String status) {
        this.student = student;
        this.course = course;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public student getStudent() {
        return student;
    }

    public void setStudent(student student) {
        this.student = student;
    }

    public courses getCourse() {
        return course;
    }

    public void setCourse(courses course) {
        this.course = course;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    @Override
    public String toString() {
        return "Student: " + student.getName() + ", Course: " + course.getName() + ", Status: " + status;
    }
}
