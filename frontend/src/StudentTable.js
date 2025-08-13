import React from 'react';

function StudentTable({ students }) {
  return (
    <div>
      <h3>Student List</h3>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>DOB</th>
            <th>Joining Date</th>
            <th>Status</th>
            <th>Department</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.name}</td>
              <td>{stu.email}</td>
              <td>{stu.phone}</td>
              <td>{stu.dob}</td>
              <td>{stu.joining_date}</td>
              <td>{stu.status}</td>
              <td>{stu.department?.name}</td>
              <td>{stu.roles?.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
