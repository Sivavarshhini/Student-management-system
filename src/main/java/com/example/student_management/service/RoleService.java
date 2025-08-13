package com.example.student_management.service;
import com.example.student_management.entity.role;
import com.example.student_management.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class RoleService {
    @Autowired
    private RoleRepository roleRepository;

    public List<role> getAllRoles() {
        return roleRepository.findAll();
    }

    public Optional<role> getRoleById(int id) {
        return roleRepository.findById(id);
    }

    public role saveRole(role r) {
        return roleRepository.save(r);
    }

    public void deleteRole(int id) {
        roleRepository.deleteById(id);
    }
}
