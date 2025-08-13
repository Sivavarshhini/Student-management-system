package com.example.student_management.controller;

import com.example.student_management.entity.dept;
import com.example.student_management.entity.student;
import com.example.student_management.service.DeptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/departments")
@CrossOrigin(origins = "http://localhost:3000")
public class DeptController {

    @Autowired
    private DeptService deptService;

    // Add a new department
    @PostMapping
    public dept addDepartment(@RequestBody dept department) {
        return deptService.addDepartment(department);
    }

    // Get all departments
    @GetMapping
    public List<dept> getAllDepartments() {
        return deptService.getAllDepartments();
    }

    // Get department by ID
    @GetMapping("/{id}")
    public Optional<dept> getDepartmentById(@PathVariable int id) {
        return deptService.getDepartmentById(id);
    }

    // Get department by name
    @GetMapping("/name/{name}")
    public Optional<dept> getDepartmentByName(@PathVariable String name) {
        return deptService.getDepartmentByName(name);
    }

    // Delete department by ID
    @DeleteMapping("/{id}")
    public void deleteDepartmentById(@PathVariable int id) {
        deptService.deleteDepartmentById(id);
    }

    // Add a course to the department
    @PutMapping("/{id}/add-course")
    public dept addCourseToDepartment(@PathVariable int id, @RequestBody String courseName) {
        return deptService.addCourseToDepartment(id, courseName);
    }
    @GetMapping("/{deptId}/students")
    public List<student> getStudentsInDepartment(@PathVariable int deptId) {
        return deptService.getStudentsInDepartment(deptId);
    }
}
