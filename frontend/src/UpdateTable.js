import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UpdateTable() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  // Fetch all necessary data on mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentRes, deptRes, roleRes] = await Promise.all([
        axios.get('http://localhost:8080/students'),
        axios.get('http://localhost:8080/departments'),
        axios.get('http://localhost:8080/roles')
      ]);
      setStudents(studentRes.data);
      setDepartments(deptRes.data);
      setRoles(roleRes.data);
    } catch (err) {
      console.error('Data fetch error:', err);
    }
  };

  const handleEditClick = (student) => {
    setEditStudent({
      id: student.id,
      name: student.name,
      email: student.email,
      phone: student.phone,
      dob: student.dob,
      joining_date: student.joining_date,
      status: student.status,
      departmentId: student.department?.id || '',
      roleId: student.role?.id || ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: editStudent.name,
      email: editStudent.email,
      phone: editStudent.phone,
      dob: editStudent.dob,
      joining_date: editStudent.joining_date,
      status: editStudent.status,
      department: { id: parseInt(editStudent.departmentId) },
      role: { id: parseInt(editStudent.roleId) }
    };

    try {
      await axios.put(`http://localhost:8080/students/${editStudent.id}`, payload);
      alert('Student updated successfully!');
      setEditStudent(null);
      fetchData(); // refresh list
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update student.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Students</h2>
      <table border="1" cellPadding="10" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
            <th>DOB</th><th>Joining Date</th><th>Status</th>
            <th>Department</th><th>Role</th><th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {students.map(stu => (
            <tr key={stu.id}>
              <td>{stu.id}</td>
              <td>{stu.name}</td>
              <td>{stu.email}</td>
              <td>{stu.phone}</td>
              <td>{stu.dob}</td>
              <td>{stu.joining_date}</td>
              <td>{stu.status}</td>
              <td>{stu.department?.name || 'N/A'}</td>
              <td>{stu.roles?.title || 'N/A'}</td>
              <td>
                <button onClick={() => handleEditClick(stu)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editStudent && (
        <form onSubmit={handleUpdateSubmit} style={{
          marginTop: '30px',
          backgroundColor: '#f9f9f9',
          padding: '20px',
          maxWidth: '500px',
          margin: '30px auto',
          borderRadius: '8px',
          boxShadow: '0 0 8px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          <h3>Edit Student: {editStudent.name}</h3>

          <label>Name</label>
          <input name="name" value={editStudent.name} onChange={handleChange} required />

          <label>Email</label>
          <input name="email" value={editStudent.email} onChange={handleChange} required />

          <label>Phone</label>
          <input name="phone" value={editStudent.phone} onChange={handleChange} required />

          <label>DOB</label>
          <input type="date" name="dob" value={editStudent.dob} onChange={handleChange} required />

          <label>Joining Date</label>
          <input type="date" name="joining_date" value={editStudent.joining_date} onChange={handleChange} required />

          <label>Status</label>
          <select name="status" value={editStudent.status} onChange={handleChange} required>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <label>Department</label>
          <select name="departmentId" value={editStudent.departmentId} onChange={handleChange} required>
            <option value="">Select</option>
            {departments.map(dep => (
              <option key={dep.id} value={dep.id}>{dep.name}</option>
            ))}
          </select>

          <label>Role</label>
          <select name="roleId" value={editStudent.roleId} onChange={handleChange} required>
            <option value="">Select</option>
            {roles.map(role => (
              <option key={role.id} value={role.id}>{role.title}</option>
            ))}
          </select>

          <button type="submit" style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '10px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>Update Student</button>
        </form>
      )}
    </div>
  );
}

export default UpdateTable;
