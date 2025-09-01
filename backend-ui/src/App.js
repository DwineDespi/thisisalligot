import React, { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'https://fordemo-ot4j.onrender.com';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post(`${API_BASE_URL}/users`, {
        username,
        password
      });

      // No success message is displayed. The form simply becomes ready for a new submission.
    } catch (err) {
      if (err.response) {
        setError(`Error ${err.response.status}: ${err.response.data?.message || err.response.statusText}`);
      } else if (err.request) {
        setError('Network error: Unable to connect to the server');
      } else {
        setError(`Error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">Backend API</h1>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <div className="form-card">
            <h2>Create User</h2>
            <form onSubmit={handleSubmit} className="user-form">
              <div className="form-group">
                <label className="form-label" htmlFor="username">
                  Username (Surname)
                </label>
                <input
                  type="text"
                  id="username"
                  className="form-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your surname"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a password (not real)"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn"
                disabled={loading}
              >
                {loading ? 'Creating User...' : 'Create User'}
              </button>
            </form>
          </div>

          {error && (
            <div className="error">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;