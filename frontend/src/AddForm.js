import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddStudentForm = () => {
  const [student, setStudent] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    joining_date: '',
    status: '',
    departmentId: '',
    roleId: ''
  });

  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [studentsList, setStudentsList] = useState([]);
  const [message, setMessage] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchDepartments();
    fetchRoles();
    fetchStudents();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('http://localhost:8080/departments');
      setDepartments(res.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const fetchRoles = async () => {
    try {
      const res = await axios.get('http://localhost:8080/roles');
      setRoles(res.data);
    } catch (error) {
      console.error('Error fetching roles:', error);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:8080/students');
      setStudentsList(res.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };



 const handleChange = (e) => {
   setStudent({ ...student, [e.target.name]: e.target.value });
 };

 const handleSubmit = async (e) => {
   e.preventDefault();

   const payload = {
     name: student.name,
     email: student.email,
     phone: student.phone,
     dob: student.dob,
     joining_date: student.joining_date,
     status: student.status,
     department: { id: parseInt(student.departmentId) },
     role: { id: parseInt(student.roleId) }
   };

   try {
     if (isEditMode) {
       await axios.put(`http://localhost:8080/students/${editId}`, payload);
       setMessage('Student updated successfully!');
     } else {
       await axios.post('http://localhost:8080/students', payload);
       setMessage('Student added successfully!');
     }

     // Reset form
     setStudent({
       name: '',
       email: '',
       phone: '',
       dob: '',
       joining_date: '',
       status: '',
       departmentId: '',
       roleId: ''
     });

     setIsEditMode(false);
     setEditId(null);
     fetchStudents(); // Refresh table
   } catch (error) {
     console.error('Error saving student:', error);
     setMessage('Failed to save student.');
   }
 };

 const handleEdit = (stu) => {
   setStudent({
     name: stu.name || '',
     email: stu.email || '',
     phone: stu.phone || '',
     dob: stu.dob || '',
     joining_date: stu.joining_date || '',
     status: stu.status || '',
     departmentId: stu.department?.id?.toString() || '',
     roleId: stu.role?.id?.toString() || ''
   });
   setIsEditMode(true);
   setEditId(stu.id);
 };


  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`);
      setMessage('Student deleted successfully.');
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
      setMessage('Failed to delete student.');
    }
  };

  const formStyle = {
    maxWidth: '650px',
    margin: '20px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#f9f9f9',
    fontFamily: 'Arial'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold'
  };

  const inputStyle = {
    width: '100%',
    padding: '8px',
    marginBottom: '15px',
    borderRadius: '4px',
    border: '1px solid #ccc'
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: isEditMode ? '#007bff' : '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  const tableStyle = {
    width: '90%',
    margin: '30px auto',
    borderCollapse: 'collapse'
  };

  const thTdStyle = {
    border: '1px solid #ccc',
    padding: '8px',
    textAlign: 'left'
  };

  const actionButton = {
    marginRight: '10px',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
    border: 'none'
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>{isEditMode ? 'Edit Student' : 'Add Student'}</h2>
        {message && <p>{message}</p>}

        <label style={labelStyle}>Name:</label>
        <input style={inputStyle} type="text" name="name" value={student.name} onChange={handleChange} required />

        <label style={labelStyle}>Email:</label>
        <input style={inputStyle} type="email" name="email" value={student.email} onChange={handleChange} required />

        <label style={labelStyle}>Phone:</label>
        <input style={inputStyle} type="text" name="phone" value={student.phone} onChange={handleChange} required />

        <label style={labelStyle}>Date of Birth:</label>
        <input style={inputStyle} type="date" name="dob" value={student.dob} onChange={handleChange} required />

        <label style={labelStyle}>Joining Date:</label>
        <input style={inputStyle} type="date" name="joining_date" value={student.joining_date} onChange={handleChange} required />

        <label style={labelStyle}>Status:</label>
        <input style={inputStyle} type="text" name="status" value={student.status} onChange={handleChange} required />

        <label style={labelStyle}>Department:</label>
        <select style={inputStyle} name="departmentId" value={student.departmentId} onChange={handleChange} required>
          <option value="">-- Select Department --</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.id}>{dept.name}</option>
          ))}
        </select>

        <label style={labelStyle}>Role:</label>
        <select style={inputStyle} name="roleId" value={student.roleId} onChange={handleChange} required>
          <option value="">-- Select Role --</option>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>{role.title}</option>
          ))}
        </select>

        <button type="submit" style={buttonStyle}>
          {isEditMode ? 'Update Student' : 'Add Student'}
        </button>
      </form>

      <h2 style={{ textAlign: 'center' }}>Student List</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thTdStyle}>ID</th>
            <th style={thTdStyle}>Name</th>
            <th style={thTdStyle}>Email</th>
            <th style={thTdStyle}>Phone</th>
            <th style={thTdStyle}>DOB</th>
            <th style={thTdStyle}>Joining Date</th>
            <th style={thTdStyle}>Status</th>
            <th style={thTdStyle}>Department</th>
            <th style={thTdStyle}>Role</th>
            <th style={thTdStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {studentsList.map((s) => (
            <tr key={s.id}>
              <td style={thTdStyle}>{s.id}</td>
              <td style={thTdStyle}>{s.name}</td>
              <td style={thTdStyle}>{s.email}</td>
              <td style={thTdStyle}>{s.phone}</td>
              <td style={thTdStyle}>{s.dob}</td>
              <td style={thTdStyle}>{s.joining_date}</td>
              <td style={thTdStyle}>{s.status}</td>
              <td style={thTdStyle}>{s.department?.name || '-'}</td>
              <td style={thTdStyle}>{s.role?.title || '-'}</td>
              <td style={thTdStyle}>
                <button style={{ ...actionButton, backgroundColor: '#ffc107' }} onClick={() => handleEdit(s)}>Edit</button>
                <button style={{ ...actionButton, backgroundColor: '#dc3545', color: 'white' }} onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AddStudentForm;
