import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import './History.css';

function TransactionHistory() {
  const { accountNumber } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/transaction/history/${accountNumber}`)
      .then((res) => setTransactions(res.data))
      .catch(() => setError('Failed to load history'))
      .finally(() => setLoading(false));
  }, [accountNumber]);

  return (
    <div className="dashboard">
      <h2>Transaction History — {accountNumber}</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && transactions.length === 0 && <p>No transactions yet.</p>}

      {transactions.map((txn) => {
        const isCredit = txn.toAccountNumber === accountNumber;
        return (
          <div className="transaction-row" key={txn.id}>
            <div>
              <p>{txn.type} — {txn.description}</p>
              <p className="txn-time">{new Date(txn.createdAt).toLocaleString()}</p>
            </div>
            <p className={isCredit ? 'txn-credit' : 'txn-debit'}>
              {isCredit ? '+' : '-'} ₹{txn.amount}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default TransactionHistory;