package com.example.student_management.controller;

import com.example.student_management.entity.courses;
import com.example.student_management.service.CoursesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/courses")
public class CoursesController {

    @Autowired
    private CoursesService coursesService;

    // Add a new course
    @PostMapping
    public courses addCourse(@RequestBody courses course) {
        return coursesService.addCourse(course);
    }

    // Get all courses
    @GetMapping
    public List<courses> getAllCourses() {
        return coursesService.getAllCourses();
    }

    // Get course by ID
    @GetMapping("/{id}")
    public Optional<courses> getCourseById(@PathVariable int id) {
        return coursesService.getCourseById(id);
    }

    // Delete course by ID
    @DeleteMapping("/{id}")
    public void deleteCourseById(@PathVariable int id) {
        coursesService.deleteCourseById(id);
    }

    // Assign an existing course to a department
    @PutMapping("/{courseId}/assign-to-dept/{deptId}")
    public courses assignCourseToDepartment(@PathVariable int courseId, @PathVariable int deptId) {
        return coursesService.assignCourseToDepartment(courseId, deptId);
    }
}

