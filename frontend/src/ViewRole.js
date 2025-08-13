import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ViewRoles = () => {
  const [roles, setRoles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/roles')
      .then(res => setRoles(res.data))
      .catch(err => console.error('Error fetching roles:', err));
  }, []);

  const handleClick = (roleId) => {
    navigate(`/view-role/${roleId}`);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h2>Select a Role</h2>
      {roles.length === 0 ? (
        <p>No roles found.</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {roles.map(role => (
            <div
              key={role.id}
              onClick={() => handleClick(role.id)}
              style={{
                padding: '20px',
                border: '1px solid #ccc',
                borderRadius: '8px',
                cursor: 'pointer',
                width: '150px',
                textAlign: 'center',
                background: '#f5f5f5',
                boxShadow: '2px 2px 6px rgba(0,0,0,0.1)'
              }}
            >
              {role.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewRoles;
