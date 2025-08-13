package com.example.student_management.service;

import com.example.student_management.entity.dept;
import com.example.student_management.repository.DeptRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.student_management.entity.student;
import com.example.student_management.repository.StudentRepository;


import java.util.List;
import java.util.Optional;

@Service
public class DeptService {

    @Autowired
    private DeptRepository deptRepository;
    @Autowired
    private StudentRepository studentRepository;


    // Add a new department
    public dept addDepartment(dept department) {
        return deptRepository.save(department);
    }

    // Get all departments
    public List<dept> getAllDepartments() {
        return deptRepository.findAll();
    }

    // Get department by ID
    public Optional<dept> getDepartmentById(int id) {
        return deptRepository.findById(id);
    }

    // Get department by name
    public Optional<dept> getDepartmentByName(String name) {
        return deptRepository.findByName(name);
    }

    // Delete department by ID
    public void deleteDepartmentById(int id) {
        deptRepository.deleteById(id);
    }

    // Add course to a department
    public dept addCourseToDepartment(int id, String courseName) {
        Optional<dept> optionalDept = deptRepository.findById(id);
        if (optionalDept.isPresent()) {
            dept d = optionalDept.get();
            d.addCourse(courseName);
            return deptRepository.save(d);
        }
        return null;
    }
    public List<student> getStudentsInDepartment(int deptId) {
        return studentRepository.findAll().stream()
                .filter(s -> s.getDepartment() != null && s.getDepartment().getId() == deptId)
                .toList();
    }
}
