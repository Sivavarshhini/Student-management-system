package com.example.student_management.service;
import com.example.student_management.entity.marks;
import com.example.student_management.repository.MarksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    public List<marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Optional<marks> getMarksById(int id) {
        return marksRepository.findById(id);
    }

    public List<marks> getMarksByStudentId(int studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public marks saveMarks(marks m) {
        int total = m.getSubject1() + m.getSubject2() + m.getSubject3();
        float average = total / 3.0f;
        String result = (m.getSubject1() >= 35 && m.getSubject2() >= 35 && m.getSubject3() >= 35) ? "Pass" : "Fail";

        m.setTotal(total);
        m.setAverage(average);
        m.setResult(result);

        return marksRepository.save(m);
    }

    public void deleteMarks(int id) {
        marksRepository.deleteById(id);
    }
}

