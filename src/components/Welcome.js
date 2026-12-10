import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../services/api';

// Lecture 52 & 145: Functional component declaration with export default at the bottom.
function Welcome() {
  // Lecture 51 & 59: Separate useState hooks for API data, loading status, and error text.
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // Lecture 52 & 54: Empty dependency array [] runs the fetch once after initial render,
  // avoiding an infinite re-render loop.
  useEffect(() => {
    // Lecture 141: async/await with try/catch handles asynchronous Promises cleanly.
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError('Failed to load users.');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleNext = () => {
    navigate('/next');
  };

  return (
    <div className="page-container">
      <div className="card card-wide">
        <h1 className="page-title">Welcome</h1>

        {loading && <p className="status-text">Loading...</p>}

        {!loading && error && <p className="error-text">{error}</p>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {/* Lecture 19 & 53: .map() renders each item with a unique key prop */}
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          type="button"
          className="btn btn-auto"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Welcome;
