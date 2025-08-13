package com.example.student_management.service;

import com.example.student_management.entity.courses;
import com.example.student_management.entity.dept;
import com.example.student_management.repository.CoursesRepository;
import com.example.student_management.repository.DeptRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CoursesService {

    @Autowired
    private CoursesRepository courseRepository;

    @Autowired
    private DeptRepository deptRepository;

    // Add a new course
    public courses addCourse(courses course) {
        return courseRepository.save(course);
    }

    // Get all courses
    public List<courses> getAllCourses() {
        return courseRepository.findAll();
    }

    // Get a course by ID
    public Optional<courses> getCourseById(int id) {
        return courseRepository.findById(id);
    }

    // Delete a course by ID
    public void deleteCourseById(int id) {
        courseRepository.deleteById(id);
    }

    // Assign course to department by deptId
    public courses assignCourseToDepartment(int courseId, int deptId) {
        Optional<courses> optionalCourse = courseRepository.findById(courseId);
        Optional<dept> optionalDept = deptRepository.findById(deptId);

        if (optionalCourse.isPresent() && optionalDept.isPresent()) {
            courses c = optionalCourse.get();
            c.setDepartment(optionalDept.get());
            return courseRepository.save(c);
        }
        return null;
    }
}
