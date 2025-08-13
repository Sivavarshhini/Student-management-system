import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StudentForm({ onSubmit, existingData = null, onCancel }) {
  const [student, setStudent] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    joining_date: '',
    status: '',
    departmentId: '',
    roleId: '',
  });

  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/departments')
      .then((res) => {
        console.log("Departments loaded:", res.data);
        setDepartments(res.data);
      });

    axios.get('http://localhost:8080/roles')
      .then((res) => {
        console.log("Roles loaded:", res.data);
        setRoles(res.data);
      });
  }, []);

  useEffect(() => {
    if (existingData) {
      setStudent(existingData);
    }
  }, [existingData]);

  const handleChange = (e) => {
    /*const { name, value } = e.target;
    setStudent((prev) => {
      const updated = { ...prev, [name]: value };
      console.log("Updated student state:", updated);
      return updated;
    });*/
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    /*const formattedStudent = {
      ...student,
      departmentId: parseInt(student.departmentId),
      roleId: parseInt(student.roleId),
    };*/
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

    await axios.post('http://localhost:8080/students', payload);
    setMessage('Student added successfully!');
    console.log("Submitting student:", payload);
    //onSubmit(payload);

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
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
      {['name', 'email', 'phone', 'status'].map((field) => (
        <div key={field} style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>
            {field.toUpperCase()}:
          </label>
          <input
            type="text"
            name={field}
            value={student[field] || ''}
            onChange={handleChange}
            required
            style={{ padding: '8px', fontSize: '14px' }}
          />
        </div>
      ))}

      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>DOB:</label>
        <input
          type="date"
          name="dob"
          value={student.dob}
          onChange={handleChange}
          required
          style={{ padding: '8px', fontSize: '14px' }}
        />
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Joining Date:</label>
        <input
          type="date"
          name="joining_date"
          value={student.joining_date}
          onChange={handleChange}
          required
          style={{ padding: '8px', fontSize: '14px' }}
        />
      </div>


      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Department:</label>
        <select
          name="departmentId"
          value={student.departmentId?.toString() || ''}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.id.toString()}>
              {dept.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Role:</label>
        <select
          name="roleId"
          value={student.roleId?.toString() || ''}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>
          {roles.map((role) => (
            <option key={role.id} value={role.id.toString()}>
              {role.title}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: '30px' }}>
        <button type="submit" style={submitStyle}>Submit</button>
        {onCancel && (
          <button type="button" onClick={onCancel} style={cancelStyle}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

const submitStyle = {
  marginRight: '10px',
  backgroundColor: '#2196F3',
  color: 'white',
  padding: '10px 20px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '14px',
};

const cancelStyle = {
  backgroundColor: '#f44336',
  color: 'white',
  padding: '10px 20px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '14px',
};

export default StudentForm;
