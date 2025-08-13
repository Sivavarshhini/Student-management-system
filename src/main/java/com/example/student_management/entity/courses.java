package com.example.student_management.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "course")
public class courses{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String description;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private dept department;

    @ElementCollection
    @CollectionTable(name = "course_professors", joinColumns = @JoinColumn(name = "course_id"))
    @Column(name = "professor_name")
    private List<String> professors = new ArrayList<>();

    // Default constructor
    public courses() {}

    // Parameterized constructor
    public courses(String name, String description, dept department) {
        this.name = name;
        this.description = description;
        this.department = department;
        this.professors = new ArrayList<>();
    }

    public void addProfessor(String professorName) {
        this.professors.add(professorName);
    }

    // Getters and Setters

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public dept getDepartment() {
        return department;
    }

    public void setDepartment(dept department) {
        this.department = department;
    }

    public List<String> getProfessors() {
        return professors;
    }

    public void setProfessors(List<String> professors) {
        this.professors = professors;
    }

    @Override
    public String toString() {
        return "Course: " + name + " Dept: " + (department != null ? department.getName() : "None") + " Professors: " + professors;
    }
}