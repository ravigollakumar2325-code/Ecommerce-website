import { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { FaStore, FaArrowLeft } from 'react-icons/fa';

const Login = () => {
  const { login, isLoggedIn } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(location.state?.defaultRole || 'customer');

  useEffect(() => {
    if (isLoggedIn) navigate('/dashboard');
  }, [isLoggedIn, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email, role);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-body-tertiary">
      <div className="card shadow-lg border-0 rounded-4 p-5" style={{ width: '450px' }}>
        <Link to="/" className="text-muted mb-4 text-decoration-none small"><FaArrowLeft /> Back to Home</Link>
        <div className="text-center mb-4">
          <FaStore size={45} className="text-primary mb-3" />
          <h3 className="fw-bold">Welcome Back</h3>
          <p className="text-muted small">Login to ShopSphere Pro</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label small fw-bold">Email address</label>
            <input type="email" className="form-control form-control-lg bg-light" placeholder="name@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">Password</label>
            <input type="password" className="form-control form-control-lg bg-light" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">Login As</label>
            <select className="form-select form-select-lg bg-light" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="customer">Customer (Buyer)</option>
              <option value="seller">Seller (Merchant)</option>
              <option value="admin">Admin (Superuser)</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold py-3 rounded-pill fs-5">Sign In</button>
        </form>
      </div>
    </div>
  );
};
export default Login;