package com.example.student_management.controller;

import com.example.student_management.entity.student;
import com.example.student_management.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping
    public student addStudent(@RequestBody student s) {
        return studentService.addStudent(s);
    }

    @GetMapping
    public List<student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/{id}")
    public Optional<student> getStudentById(@PathVariable int id) {
        return studentService.getStudentById(id);
    }

    @PutMapping("/{id}")
    public student updateStudent(@PathVariable int id, @RequestBody student updatedStudent) {
        updatedStudent.setId(id);
        return studentService.updateStudent(id, updatedStudent);
    }

    @DeleteMapping("/{id}")
    public void deleteStudentById(@PathVariable int id) {
        studentService.deleteStudentById(id);
    }

    @PutMapping("/{studentId}/assign-dept/{deptId}")
    public student assignDepartmentToStudent(@PathVariable int studentId, @PathVariable int deptId) {
        return studentService.assignDepartmentToStudent(studentId, deptId);
    }
    @GetMapping("/by-role/{roleId}")
    public List<student> getStudentsByRole(@PathVariable int roleId) {
        return studentService.getStudentsByRole(roleId);
    }


}
