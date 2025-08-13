package com.example.student_management.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "department")
public class dept {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String description;

    @ElementCollection
    @CollectionTable(name = "department_courses", joinColumns = @JoinColumn(name = "department_id"))
    @Column(name = "course_name")
    private List<String> courses;
    public dept() {}

    public dept(int id, String name, String description) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.courses = new ArrayList<>();
    }

    public void addCourse(String course) {
        this.courses.add(course);
    }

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

    public List<String> getCourses()
    {
        return courses;
    }

    public void setCourses(List<String> courses) {
        this.courses = courses;
    }

    @Override
    public String toString() {
        return "Department: " + name + " Description: " + description + " Courses: " + String.join(", ", courses);
    }
}
