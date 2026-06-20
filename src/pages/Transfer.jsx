import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../api/axios';
import './Auth.css';
import './Forms.css';

function Transfer() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    fromAccountNumber: searchParams.get('from') || '',
    toAccountNumber: '',
    amount: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await api.post('/transaction/transfer', {
        ...form,
        amount: parseFloat(form.amount),
      });
      setSuccess(`Transfer successful! ₹${res.data.amount} sent.`);
      setForm({ ...form, toAccountNumber: '', amount: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Transfer Money</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="fromAccountNumber"
          placeholder="From Account"
          value={form.fromAccountNumber}
          onChange={handleChange}
          required
        />
        <input
          name="toAccountNumber"
          placeholder="To Account Number"
          value={form.toAccountNumber}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          step="0.01"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
        />
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Send Transfer'}
        </button>
      </form>
    </div>
  );
}

export default Transfer;