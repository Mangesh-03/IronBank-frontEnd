import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

function Dashboard() {
  const { email, role, logout } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const [accountType, setAccountType] = useState('SAVINGS');

  const fetchAccounts = async () => {
    try {
      const res = await api.get('/accounts/my');
      setAccounts(res.data);
    } catch (err) {
      setError('Failed to load accounts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleCreateAccount = async () => {
    setCreating(true);
    try {
      await api.post('/accounts/create', { accountType });
      fetchAccounts(); // refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account');
    } finally {
      setCreating(false);
    }
  };

  if (loading) return <p>Loading your accounts...</p>;

  return (
  <div>
    <h3>Your Accounts</h3>
    {error && <p className="error">{error}</p>}

    <div className="account-list">
      {accounts.length === 0 && <p>No accounts yet — create one below!</p>}
      {accounts.map((acc) => (
        <div className="account-card" key={acc.id}>
          <p className="account-number">{acc.accountNumber}</p>
          <p className="account-type">{acc.accountType}</p>
          <p className="account-balance">₹ {acc.balance}</p>
          <p className={acc.active ? 'status-active' : 'status-inactive'}>
            {acc.active ? 'Active' : 'Inactive'}
          </p>
          <div className="account-actions">
            <Link to={`/transfer?from=${acc.accountNumber}`}>Transfer</Link>
            <Link to={`/deposit-withdraw?account=${acc.accountNumber}`}>Deposit/Withdraw</Link>
            <Link to={`/history/${acc.accountNumber}`}>History</Link>
          </div>
        </div>
      ))}
    </div>

    <div className="create-account">
      <h4>Create New Account</h4>
      <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
        <option value="SAVINGS">Savings</option>
        <option value="CURRENT">Current</option>
      </select>
      <button onClick={handleCreateAccount} disabled={creating}>
        {creating ? 'Creating...' : 'Create Account'}
      </button>
    </div>
  </div>
);
}

export default Dashboard;