    package com.example.student_management.entity;
    //import java.time.LocalDate;

    import com.fasterxml.jackson.annotation.JsonProperty;
    import jakarta.persistence.*;

    @Entity
    @Table(name = "student")
    public class student {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private int id;
        private String name;
        private String email;

        @Column(name = "phone")
        @JsonProperty("phone")
        private String phoneNo;

        private String status;
        private String dob;

        @Column(name = "joining_date")
        @JsonProperty("joining_date")
        private String joiningDate;

        @ManyToOne(fetch = FetchType.EAGER)
        @JoinColumn(name = "department_id")
        private dept department;


        @ManyToOne(fetch = FetchType.EAGER)
        @JoinColumn(name = "role_id")

        private role role;

        public student() {
        }

        public student(String name, String email, String phoneNo, String status, String dob, String joiningDate, dept department, role roles) {
            this.name = name;
            this.email = email;
            this.phoneNo = phoneNo;
            this.status = status;
            this.dob = dob;
            this.joiningDate = joiningDate;
            this.department = department;
            this.role = roles;
        }

        public int getId() {
            return id;
        }

        public void setId(int id) {
            this.id = id;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        @JsonProperty("phone")
        public String getPhoneNo() {
            return phoneNo;
        }

        @JsonProperty("phone")
        public void setPhoneNo(String phoneNo) {
            this.phoneNo = phoneNo;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public String getDob() {
            return dob;
        }

        public void setDob(String dob) {
            this.dob = dob;
        }

        @JsonProperty("joining_date")
        public String getJoiningDate() {
            return joiningDate;
        }

        @JsonProperty("joining_date")
        public void setJoiningDate(String joiningDate) {
            this.joiningDate = joiningDate;
        }

        public role getRoles() {
            return role;
        }

        public void setRoles(role roles) {
            this.role = roles;
        }

        @JsonProperty("department")
        public dept getDepartment() {
            return department;
        }

        @JsonProperty("department")
        public void setDepartment(dept department) {
            this.department = department;
        }
        public String toString() {
            return "Student{" +
                    "id=" + id +
                    ", name='" + name + '\'' +
                    ", email='" + email + '\'' +
                    ", phoneNo='" + phoneNo + '\'' +
                    ", status='" + status + '\'' +
                    ", dob='" + dob + '\'' +
                    ", joiningDate='" + joiningDate + '\'' +
                    ", department=" + (department != null ? department.getName() : "null") +
                    ", role=" + (role != null ? role.getTitle() : "null") +
                    '}';
        }
    }

