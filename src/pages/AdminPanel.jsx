import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './Dashboard.css';

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (err) {
      setError('Failed to load users — admin access required');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUnlock = async (email) => {
    setMessage('');
    try {
      const res = await api.put(`/admin/unlock/${email}`);
      setMessage(res.data);
      fetchUsers(); // refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Unlock failed');
    }
  };

  if (loading) return <p style={{ padding: 24 }}>Loading users...</p>;

  return (
    <div className="dashboard">
      <h2 style={{ marginBottom: 20 }}>Admin Panel — All Users</h2>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      <div className="account-list">
        {users.map((user) => (
          <div className="account-card" key={user.id}>
            <p className="account-number">{user.fullName}</p>
            <p className="account-type">{user.email}</p>
            <p style={{ margin: '8px 0', fontSize: '13px', color: '#94a3b8' }}>
              Role: {user.role}
            </p>
            <p className={user.locked ? 'status-inactive' : 'status-active'}>
              {user.locked ? '🔒 Locked' : '✅ Unlocked'}
            </p>
            {user.locked && (
              <button
                onClick={() => handleUnlock(user.email)}
                style={{
                  marginTop: '12px',
                  width: 'auto',
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '6px',
                  background: '#00d4ff',
                  color: '#0f1419',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Unlock Account
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;