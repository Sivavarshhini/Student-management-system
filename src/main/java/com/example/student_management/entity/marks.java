package com.example.student_management.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "student_id")
    private int studentId;

    private int subject1;
    private int subject2;
    private int subject3;
    private int total;
    private float average;
    private String result;

    public marks() {}

    public marks(int studentId, int subject1, int subject2, int subject3) {
        this.studentId = studentId;
        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.total = subject1 + subject2 + subject3;
        this.average = total / 3.0f;
        this.result = (subject1 >= 35 && subject2 >= 35 && subject3 >= 35) ? "Pass" : "Fail";
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getStudentId() {
        return studentId;
    }

    public void setStudentId(int studentId) {
        this.studentId = studentId;
    }

    public int getSubject1() {
        return subject1;
    }

    public void setSubject1(int subject1) {
        this.subject1 = subject1;
    }

    public int getSubject2() {
        return subject2;
    }

    public void setSubject2(int subject2) {
        this.subject2 = subject2;
    }

    public int getSubject3() {
        return subject3;
    }

    public void setSubject3(int subject3) {
        this.subject3 = subject3;
    }

    public int getTotal() {
        return total;
    }

    public void setTotal(int total) {
        this.total = total;
    }

    public float getAverage() {
        return average;
    }

    public void setAverage(float average) {
        this.average = average;
    }

    public String getResult() {
        return result;
    }

    public void setResult(String result) {
        this.result = result;
    }

    @Override
    public String toString() {
        return "Marks{" +
                "studentId=" + studentId +
                ", subject1=" + subject1 +
                ", subject2=" + subject2 +
                ", subject3=" + subject3 +
                ", total=" + total +
                ", average=" + average +
                ", result='" + result + '\'' +
                '}';
    }
}