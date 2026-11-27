import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { FaShoppingCart, FaSun, FaMoon, FaExchangeAlt, FaUserCircle, FaStore, FaSignOutAlt } from 'react-icons/fa';
 
const Navbar = () => {
  const { theme, setTheme, isRTL, setIsRTL, user, isLoggedIn, logout, cart } = useContext(AppContext);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();
 
  const handleRoleSelect = (role) => {
    // Navigate to login, passing role in state
    navigate('/login', { state: { defaultRole: role } });
  };
 
  return (
    <nav className="navbar navbar-expand-lg bg-body border-bottom py-3 sticky-top">
      <div className="container-fluid px-4">
        <Link className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2" to="/">
          <div className="bg-primary text-white p-2 rounded-3"><FaStore size={20} /></div>
          ShopSphere Pro
        </Link>
 
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
 
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item"><Link className="nav-link px-3" to="/">Home</Link></li>
            <li className="nav-item"><a className="nav-link px-3" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="#gallery">Categories</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="#about">About</a></li>
            
            {/* Dashboards Dropdown */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle px-3" href="#" role="button" data-bs-toggle="dropdown">
                Dashboards
              </a>
              <ul className="dropdown-menu shadow border-0 rounded-3">
                <li><button className="dropdown-item py-2" onClick={() => handleRoleSelect('customer')}>Customer Login</button></li>
                <li><button className="dropdown-item py-2" onClick={() => handleRoleSelect('seller')}>Seller Login</button></li>
                <li><button className="dropdown-item py-2" onClick={() => handleRoleSelect('admin')}>Admin Login</button></li>
              </ul>
            </li>
          </ul>
 
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px'}} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <button className="btn btn-outline-secondary rounded-pill px-3 py-2 d-flex align-items-center gap-2" onClick={() => setIsRTL(!isRTL)}>
              <FaExchangeAlt /> {isRTL ? 'RTL' : 'LTR'}
            </button>
            
            <Link to="/cart" className="btn btn-outline-dark position-relative rounded-circle p-2" style={{width: '40px', height: '40px'}}>
              <FaShoppingCart />
              {totalItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontSize: '0.65rem'}}>
                  {totalItems}
                </span>
              )}
            </Link>
 
            {isLoggedIn ? (
              <div className="dropdown">
                <button className="btn btn-dark fw-bold rounded-pill px-3 py-2 dropdown-toggle d-flex align-items-center gap-2" data-bs-toggle="dropdown">
                  <FaUserCircle /> {user?.name.split(' ')[0]}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                  <li><Link className="dropdown-item" to="/dashboard">My Dashboard</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger fw-bold" onClick={logout}><FaSignOutAlt className="me-1"/> Sign Out</button></li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary fw-bold rounded-pill px-4 py-2">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
 