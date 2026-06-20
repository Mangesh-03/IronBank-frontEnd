import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../api/axios';
import './Auth.css';
import './Forms.css';

function DepositWithdraw() {
  const [searchParams] = useSearchParams();
  const [accountNumber, setAccountNumber] = useState(searchParams.get('account') || '');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAction = async (type) => {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await api.post(`/transaction/${type}`, {
        accountNumber,
        amount: parseFloat(amount),
        description,
      });
      setSuccess(res.data.description);
      setAmount('');
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Deposit / Withdraw</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          placeholder="Account Number"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          required
        />
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <button onClick={() => handleAction('deposit')} disabled={loading}>
          {loading ? 'Processing...' : 'Deposit'}
        </button>
        <button onClick={() => handleAction('withdraw')} disabled={loading}>
          {loading ? 'Processing...' : 'Withdraw'}
        </button>
      </form>
    </div>
  );
}

export default DepositWithdraw;