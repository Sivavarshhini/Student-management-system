package com.example.student_management.controller;
import com.example.student_management.entity.marks;
import com.example.student_management.service.MarksService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = "http://localhost:3000")
public class MarksController {

    @Autowired
    private MarksService marksService;

    @GetMapping
    public List<marks> getAllMarks() {
        return marksService.getAllMarks();
    }

    @GetMapping("/{id}")
    public Optional<marks> getMarksById(@PathVariable int id) {
        return marksService.getMarksById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<marks> getMarksByStudentId(@PathVariable int studentId) {
        return marksService.getMarksByStudentId(studentId);
    }

    @PostMapping
    public marks addMarks(@RequestBody marks m) {
        return marksService.saveMarks(m);
    }

    @DeleteMapping("/{id}")
    public void deleteMarks(@PathVariable int id) {
        marksService.deleteMarks(id);
    }
}

