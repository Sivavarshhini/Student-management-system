import React, { useState, useEffect } from 'react';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = () => {
    fetch('/students')
      .then(res => res.json())
      .then(data => setStudents(data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = (id) => {
    fetch(`/students/${id}`, { method: 'DELETE' })
      .then(() => fetchStudents());
  };

  return (
    <div>
      <h2>Student List</h2>
      {students.length === 0 ? <p>No students found</p> : (
        <ul>
          {students.map(stu => (
            <li key={stu.id}>
              {stu.name} ({stu.email}) - {stu.status}
              <button onClick={() => deleteStudent(stu.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentList;
