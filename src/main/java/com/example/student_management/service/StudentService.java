package com.example.student_management.service;

import com.example.student_management.entity.dept;
import com.example.student_management.entity.role;
import com.example.student_management.entity.student;
import com.example.student_management.repository.DeptRepository;
import com.example.student_management.repository.StudentRepository;
import com.example.student_management.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private DeptRepository deptRepository;

    @Autowired
    private RoleRepository roleRepository;

    public student addStudent(student s) {
        return studentRepository.save(s);
    }

    public List<student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<student> getStudentById(int id) {
        return studentRepository.findById(id);
    }

    public student updateStudent(int id, student updatedStudent) {
        student existing = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with ID: " + id));

        existing.setName(updatedStudent.getName());
        existing.setEmail(updatedStudent.getEmail());
        existing.setPhoneNo(updatedStudent.getPhoneNo());
        existing.setDob(updatedStudent.getDob());
        existing.setStatus(updatedStudent.getStatus());

        if (updatedStudent.getRoles() != null && updatedStudent.getRoles().getId() > 0) {
            role roleFromDb = roleRepository.findById(updatedStudent.getRoles().getId())
                    .orElseThrow(() -> new RuntimeException("Role not found"));
            existing.setRoles(roleFromDb);
        }

        if (updatedStudent.getDepartment() != null && updatedStudent.getDepartment().getId() > 0) {
            dept deptFromDb = deptRepository.findById(updatedStudent.getDepartment().getId())
                    .orElseThrow(() -> new RuntimeException("Department not found"));
            existing.setDepartment(deptFromDb);
        }

        return studentRepository.save(existing);
    }

    public void deleteStudentById(int id) {
        studentRepository.deleteById(id);
    }

    public student assignDepartmentToStudent(int studentId, int deptId) {
        Optional<student> optionalStudent = studentRepository.findById(studentId);
        Optional<dept> optionalDept = deptRepository.findById(deptId);

        if (optionalStudent.isPresent() && optionalDept.isPresent()) {
            student s = optionalStudent.get();
            s.setDepartment(optionalDept.get());
            return studentRepository.save(s);
        }
        return null;
    }
    public List<student> getStudentsByRole(int roleId) {
        return studentRepository.findByRoleId(roleId);
    }

}
