import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import StudentForm from './StudentForm';
import RoleViewPage from './RoleViewPage';
import UpdateTable from './UpdateTable';

function App() {
  const [roles, setRoles] = useState([]);
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Load roles
  useEffect(() => {
    axios.get('http://localhost:8080/roles')
      .then(response => setRoles(response.data))
      .catch(error => console.error('Error fetching roles:', error));
  }, []);

  // Load students
  const fetchStudents = () => {
    axios.get('http://localhost:8080/students')
      .then(response => setStudents(response.data))
      .catch(error => console.error('Error fetching students:', error));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle edit button click
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  return (
    <Router>
      <nav style={{ padding: '10px', background: '#eee' }}>
        {roles.map((role) => (
          <Link
            key={role.id}
            to={`/role/${role.id}/${encodeURIComponent(role.title)}`}
            style={{ marginRight: '10px' }}
          >
            {role.title}
          </Link>
        ))}
        <Link to="/add" style={{ marginRight: '10px' }}>Add Student</Link>
        <Link to="/">Home</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <StudentForm
                onSubmit={fetchStudents}
                existingData={editingStudent}
                onCancel={() => setEditingStudent(null)}
              />
              <UpdateTable students={students} onEdit={handleEdit} />
            </div>
          }
        />
        <Route path="/add" element={
          <StudentForm
            onSubmit={fetchStudents}
            onCancel={() => setEditingStudent(null)}
          />
        } />
        <Route path="/role/:id/:title" element={<RoleViewPage />} />
        <Route path="/students/update" element={<UpdateTable />} />

      </Routes>
    </Router>
  );
}

export default App;
