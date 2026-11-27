import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { FaChartPie, FaBox, FaShoppingCart, FaUsers, FaMoneyBill, FaTruck, FaTrash, FaSignOutAlt, FaSun, FaMoon, FaExchangeAlt, FaPlus, FaUserCircle } from 'react-icons/fa';

const Dashboard = () => {
  const { user, userRole, products, addProduct, deleteProduct, orders, updateOrderStatus, logout, theme, setTheme, isRTL, setIsRTL, cart } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Electronics', image: '', desc: '' });

  const handleAddProduct = (e) => {
    e.preventDefault();
    addProduct({ ...newProduct, price: Number(newProduct.price), image: newProduct.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop" });
    setNewProduct({ name: '', price: '', category: 'Electronics', image: '', desc: '' });
    setActiveTab('inventory');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = userRole === 'admin' ? [
    { id: 'overview', icon: <FaChartPie />, name: "Admin Overview" },
    { id: 'inventory', icon: <FaBox />, name: "Global Inventory" },
    { id: 'orders', icon: <FaShoppingCart />, name: "All Orders & Tracking" },
    { id: 'users', icon: <FaUsers />, name: "Manage Users" },
    { id: 'payments', icon: <FaMoneyBill />, name: "Payment Reports" },
  ] : userRole === 'seller' ? [
    { id: 'overview', icon: <FaChartPie />, name: "Seller Overview" },
    { id: 'add-product', icon: <FaPlus />, name: "Add New Product" },
    { id: 'inventory', icon: <FaBox />, name: "My Inventory (CRUD)" },
    { id: 'orders', icon: <FaTruck />, name: "Manage Orders" },
  ] : [
    { id: 'overview', icon: <FaChartPie />, name: "My Account" },
    { id: 'my-orders', icon: <FaTruck />, name: "Order Tracking" },
  ];

  return (
    <div className="d-flex bg-body">
      {/* Sidebar */}
      <div className="d-none d-md-block bg-body-tertiary border-end p-3 sticky-top" style={{ width: '280px', height: '100vh' }}>
        <div className="d-flex flex-column h-100">
          <h5 className="fw-bold mb-4 text-center text-primary text-uppercase mt-3">{userRole} PANEL</h5>
          <ul className="nav flex-column gap-1 flex-grow-1">
            {menuItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <button
                  className={`sidebar-btn d-flex align-items-center gap-3 ${activeTab === item.id ? 'active' : 'text-body'}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.icon} {item.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-3 border-top">
            <button className="sidebar-btn d-flex align-items-center gap-2 text-danger fw-bold" onClick={handleLogout}>
              <FaSignOutAlt /> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1" style={{ height: '100vh', overflowY: 'auto' }}>

        {/* Top Header */}
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom bg-body-tertiary sticky-top">
          <h4 className="fw-bold m-0 text-capitalize">Welcome, {user?.name}</h4>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-secondary btn-sm rounded-circle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <button className="btn btn-outline-secondary btn-sm rounded-pill px-3" onClick={() => setIsRTL(!isRTL)}>
              <FaExchangeAlt /> {isRTL ? 'RTL' : 'LTR'}
            </button>
            <div className="dropdown">
              <button className="btn btn-dark btn-sm dropdown-toggle rounded-pill px-3 d-flex align-items-center gap-2" data-bs-toggle="dropdown">
                <FaUserCircle size={18} /> {userRole}
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                <li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}><FaSignOutAlt className="me-1" /> Sign Out</button></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="p-4">

          {/* OVERVIEW TAB (Filled with stats & tables) */}
          {activeTab === 'overview' && (
            <>
              <div className="row g-4 mb-4">
                <div className="col-md-3"><div className="card bg-primary text-white border-0 shadow-sm rounded-4 p-4"><h6>Total Revenue</h6><h2 className="fw-bold m-0">₹4.5L</h2></div></div>
                <div className="col-md-3"><div className="card bg-success text-white border-0 shadow-sm rounded-4 p-4"><h6>Total Orders</h6><h2 className="fw-bold m-0">{orders.length}</h2></div></div>
                <div className="col-md-3"><div className="card bg-warning text-dark border-0 shadow-sm rounded-4 p-4"><h6>Products Listed</h6><h2 className="fw-bold m-0">{products.length}</h2></div></div>
                <div className="col-md-3"><div className="card bg-info text-white border-0 shadow-sm rounded-4 p-4"><h6>{userRole === 'customer' ? 'Items in Cart' : 'Total Users'}</h6><h2 className="fw-bold m-0">{userRole === 'customer' ? cart.length : '1,240'}</h2></div></div>
              </div>

              <div className="row g-4">
                <div className="col-lg-7">
                  <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-header bg-body-tertiary border-bottom py-3">
                      <h6 className="m-0 fw-bold">Recent Orders {userRole === 'customer' ? 'by You' : ''}</h6>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">
                        <thead className="table-light"><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
                        <tbody>
                          {orders.slice(0, 5).map(o => (
                            <tr key={o.id}>
                              <td className="fw-bold">{o.id}</td>
                              <td>{o.customer}</td>
                              <td>₹{o.total.toLocaleString('en-IN')}</td>
                              <td><span className={`badge ${o.status === 'Delivered' ? 'bg-success' : 'bg-warning text-dark'}`}>{o.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-header bg-body-tertiary border-bottom py-3">
                      <h6 className="m-0 fw-bold">Sales Report (Progress)</h6>
                    </div>
                    <div className="card-body">
                      <div className="mb-4"><div className="d-flex justify-content-between small fw-bold mb-1"><span>Electronics</span><span>75%</span></div><div className="progress" style={{ height: '8px' }}><div className="progress-bar bg-primary" style={{ width: '75%' }}></div></div></div>
                      <div className="mb-4"><div className="d-flex justify-content-between small fw-bold mb-1"><span>Photography</span><span>60%</span></div><div className="progress" style={{ height: '8px' }}><div className="progress-bar bg-success" style={{ width: '60%' }}></div></div></div>
                      <div className="mb-4"><div className="d-flex justify-content-between small fw-bold mb-1"><span>Audio</span><span>85%</span></div><div className="progress" style={{ height: '8px' }}><div className="progress-bar bg-warning" style={{ width: '85%' }}></div></div></div>
                      <div><div className="d-flex justify-content-between small fw-bold mb-1"><span>Accessories</span><span>40%</span></div><div className="progress" style={{ height: '8px' }}><div className="progress-bar bg-danger" style={{ width: '40%' }}></div></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ADD PRODUCT TAB (Seller Only) */}
          {activeTab === 'add-product' && (
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-body-tertiary">
              <h5 className="fw-bold mb-4">Add New Product</h5>
              <form onSubmit={handleAddProduct} className="row g-3">
                <div className="col-md-6"><label className="small fw-bold">Product Name</label><input type="text" className="form-control" required onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} /></div>
                <div className="col-md-6"><label className="small fw-bold">Price (₹)</label><input type="number" className="form-control" required onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} /></div>
                <div className="col-md-6"><label className="small fw-bold">Image URL</label><input type="url" className="form-control" required onChange={e => setNewProduct({ ...newProduct, image: e.target.value })} /></div>
                <div className="col-md-6"><label className="small fw-bold">Description</label><input type="text" className="form-control" required onChange={e => setNewProduct({ ...newProduct, desc: e.target.value })} /></div>
                <div className="col-12 text-end mt-4"><button type="submit" className="btn btn-primary px-5 rounded-pill fw-bold">Save Product</button></div>
              </form>
            </div>
          )}

          {/* INVENTORY TAB */}
          {activeTab === 'inventory' && (
            <div className="table-responsive bg-body rounded-4 shadow-sm border">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Product</th><th>Category</th><th>Price</th><th>Seller</th><th>Action</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td><div className="d-flex align-items-center gap-3"><img src={p.image} width="50" height="50" className="rounded object-fit-cover" alt="" /><span className="fw-bold">{p.name}</span></div></td>
                      <td>{p.category}</td>
                      <td className="text-success fw-bold">₹{p.price.toLocaleString('en-IN')}</td>
                      <td>{p.seller}</td>
                      <td><button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(p.id)}><FaTrash /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ORDERS TAB */}
          {(activeTab === 'orders' || activeTab === 'my-orders') && (
            <div className="table-responsive bg-body rounded-4 shadow-sm border">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Date</th><th>Status</th>{userRole !== 'customer' && <th>Update Status</th>}</tr></thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td className="fw-bold">{o.id}</td><td>{o.customer}</td><td>₹{o.total.toLocaleString('en-IN')}</td><td>{o.date}</td>
                      <td><span className={`badge ${o.status === 'Delivered' ? 'bg-success' : o.status === 'Shipped' ? 'bg-info text-dark' : 'bg-warning text-dark'}`}>{o.status}</span></td>
                      {userRole !== 'customer' && (
                        <td>
                          <select className="form-select form-select-sm" onChange={(e) => updateOrderStatus(o.id, e.target.value)} defaultValue={o.status}>
                            <option value="Processing">Processing</option><option value="Shipped">Shipped</option><option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* USERS / PAYMENTS TAB (Admin Filler) */}
          {(activeTab === 'users' || activeTab === 'payments') && (
            <div className="row g-4">
              <div className="col-md-6"><div className="card border-0 shadow-sm rounded-4 p-4"><h5 className="fw-bold">User Management</h5><p className="text-muted small">List of registered customers and sellers in India.</p><ul className="list-group list-group-flush"><li className="list-group-item bg-transparent">Aarav Sharma (Customer)</li><li className="list-group-item bg-transparent">Priya Patel (Seller)</li><li className="list-group-item bg-transparent">Rohan Das (Customer)</li></ul></div></div>
              <div className="col-md-6"><div className="card border-0 shadow-sm rounded-4 p-4"><h5 className="fw-bold">Payment Logs</h5><p className="text-muted small">Recent successful transactions via UPI and Cards.</p><ul className="list-group list-group-flush"><li className="list-group-item bg-transparent">TXN-9982 - ₹12,999 (UPI)</li><li className="list-group-item bg-transparent">TXN-9983 - ₹45,999 (Credit Card)</li><li className="list-group-item bg-transparent">TXN-9984 - ₹3,499 (NetBanking)</li></ul></div></div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
export default Dashboard;
