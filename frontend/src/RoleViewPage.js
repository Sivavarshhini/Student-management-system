import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentForm from './StudentForm';
import StudentTable from './StudentTable';
import UpdateStudentTable from './UpdateTable';

function RoleViewPage() {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/roles')
      .then(res => setRoles(res.data))
      .catch(err => console.error('Error fetching roles:', err));
  }, []);

  const fetchStudents = () => {
    axios.get('http://localhost:8080/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error('Error fetching students:', err));
  };

  useEffect(() => {
    if (actionType === 'view' || actionType === 'delete' || actionType === 'update') {
      fetchStudents();
    }
  }, [actionType]);

  const handleRoleClick = (role) => {
    setSelectedRole(role);
    setActionType('view');
    setEditingStudent(null);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`);
      fetchStudents();
      alert('Student deleted successfully');
    } catch (err) {
      console.error('Error deleting student:', err);
      alert('Delete failed');
    }
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
  };

  const handleEditSubmit = async (updatedStudent) => {
    try {
      await axios.put(`http://localhost:8080/students/${updatedStudent.id}`, updatedStudent);
      fetchStudents();
      setEditingStudent(null);
      alert('Student updated successfully');
    } catch (err) {
      console.error('Update failed:', err);
      alert('Update failed');
    }
  };

  const handleAddSubmit = async (newStudent) => {
    try {
      await axios.post('http://localhost:8080/students', newStudent);
      fetchStudents();
      setActionType('view');
      alert('Student added successfully');
    } catch (err) {
      console.error('Add failed:', err);
      alert('Add failed');
    }
  };

  const isAdmin = selectedRole?.title?.toLowerCase() === 'admin';

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <div style={{ width: '220px', borderRight: '1px solid #ccc', padding: '20px' }}>
        <h3>Roles</h3>
        {roles.map(role => (
          <button
            key={role.id}
            onClick={() => handleRoleClick(role)}
            style={{
              display: 'block',
              width: '100%',
              background: selectedRole?.id === role.id ? '#e0e0e0' : 'none',
              border: 'none',
              textAlign: 'left',
              padding: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              color: '#007bff',
              textDecoration: 'underline',
            }}
          >
            {role.title}
          </button>
        ))}
      </div>

      {/* Main Area */}
      <div style={{ flexGrow: 1, padding: '20px' }}>
        {selectedRole && (
          <div style={{ marginBottom: '20px' }}>
            <button onClick={() => setActionType('view')} style={btnStyle}>View</button>
            {isAdmin && (
              <>
                <button onClick={() => setActionType('add')} style={btnStyle}>Add</button>
                <button onClick={() => setActionType('delete')} style={btnStyle}>Delete</button>
                <button onClick={() => setActionType('update')} style={btnStyle}>Update</button>
              </>
            )}
          </div>
        )}

        {actionType === 'view' && <StudentTable students={students} />}

        {actionType === 'add' && (
          <div>
            <h3>Add New Student</h3>
            <StudentForm onSubmit={handleAddSubmit} />
          </div>
        )}

        {actionType === 'delete' && (
          <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>ID</th><th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>DOB</th><th>Joining Date</th><th>Status</th>
                <th>Department</th><th>Role</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {students.map(stu => (
                <tr key={stu.id}>
                  <td>{stu.id}</td><td>{stu.name}</td>
                  <td>{stu.email}</td>

                  <td>{stu.phone}</td>
                  <td>{stu.dob}</td>
                  <td>{stu.joining_date}</td>
                                <td>{stu.status}</td>
                                <td>{stu.department?.name || 'N/A'}</td>
                                <td>{stu.roles?.title || 'N/A'}</td>
                  <td>
                    <button onClick={() => handleDelete(stu.id)} style={delBtnStyle}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {actionType === 'update' && (
          <>
            {editingStudent ? (
              <div style={{ marginTop: '20px' }}>
                <h3>Edit Student: {editingStudent.name}</h3>
                <StudentForm
                  existingData={editingStudent}
                  onSubmit={handleEditSubmit}
                  onCancel={() => setEditingStudent(null)}
                />
              </div>
            ) : (
              <UpdateStudentTable students={students} onEdit={handleEditClick} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  margin: '0 10px 10px 0',
  padding: '10px 20px',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

const delBtnStyle = {
  padding: '6px 12px',
  backgroundColor: '#f44336',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};

export default RoleViewPage;
