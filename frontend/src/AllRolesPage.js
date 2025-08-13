import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AllRolesPage() {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/roles')
      .then(response => {
        const sorted = response.data.sort((a, b) => a.id - b.id);
        setRoles(sorted);
      })
      .catch(error => {
        console.error('Error fetching roles:', error);
      });
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>All Roles</h2>
      {roles.length > 0 ? (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {roles.map(role => (
            <li key={role.id} style={{ marginBottom: '10px' }}>
              <Link
                to={`/roles/${role.id}`}
                style={{ color: '#007bff', textDecoration: 'none', fontSize: '18px' }}
              >
                {role.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading roles or none found.</p>
      )}
    </div>
  );
}

export default AllRolesPage;
