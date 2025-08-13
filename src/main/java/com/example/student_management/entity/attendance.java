package com.example.student_management.entity;//import java.time.LocalDate;


import jakarta.persistence.*;

@Entity
@Table(name = "attendance")
public class attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String status;
    private String notes;
    private String date;

    // Default constructor required by JPA
    public attendance() {}

    // Parameterized constructor
    public attendance(int id, String status, String notes, String date) {
        this.id = id;
        this.status = status;
        this.notes = notes;
        this.date = date;
    }

    // Getters and Setters

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    // toString method
    @Override
    public String toString() {
        return "Student ID: " + id + " Date: " + date + " Status: " + status + " Notes: " + notes;
    }
}
