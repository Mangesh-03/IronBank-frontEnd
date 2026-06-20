import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { email, role, logout } = useAuth();

  return (
    <div>
      <h2>Welcome, {email}!</h2>
      <p>Role: {role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;