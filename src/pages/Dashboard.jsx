import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { FaChartPie, FaBox, FaShoppingCart, FaUsers, FaMoneyBill, FaTruck, FaTrash, FaSignOutAlt, FaSun, FaMoon, FaExchangeAlt, FaPlus, FaUserCircle, FaUser, FaEdit } from 'react-icons/fa';
 
const Dashboard = () => {
  const { currentUser, updateProfile, userRole, products, addProduct, deleteProduct, orders, updateOrderStatus, logout, theme, setTheme, isRTL, setIsRTL } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();
  
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Electronics', image: '', desc: '' });
  const [editProfile, setEditProfile] = useState(currentUser);
 
  const handleAddProduct = (e) => {
    e.preventDefault();
    addProduct({ ...newProduct, price: Number(newProduct.price), image: newProduct.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop" });
    setNewProduct({ name: '', price: '', category: 'Electronics', image: '', desc: '' });
    setActiveTab('inventory'); 
  };
 
  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateProfile(editProfile);
  };
 
  const handleLogout = () => {
    logout();
    navigate('/');
  };
 
  const adminMenu = [
    { id: 'overview', icon: <FaChartPie />, name: "Admin Overview" },
    { id: 'inventory', icon: <FaBox />, name: "Global Inventory" },
    { id: 'orders', icon: <FaShoppingCart />, name: "All Orders" },
    { id: 'users', icon: <FaUsers />, name: "Manage Users" },
    { id: 'profile', icon: <FaUser />, name: "My Profile" },
  ];
 
  const sellerMenu = [
    { id: 'overview', icon: <FaChartPie />, name: "Seller Overview" },
    { id: 'add-product', icon: <FaPlus />, name: "Add Product" },
    { id: 'inventory', icon: <FaBox />, name: "My Inventory" },
    { id: 'orders', icon: <FaTruck />, name: "My Orders" },
    { id: 'profile', icon: <FaUser />, name: "My Profile" },
  ];
 
  const customerMenu = [
    { id: 'overview', icon: <FaChartPie />, name: "My Overview" },
    { id: 'my-orders', icon: <FaTruck />, name: "Order Tracking" },
    { id: 'profile', icon: <FaUser />, name: "My Profile" },
  ];
 
  const activeMenu = userRole === 'admin' ? adminMenu : userRole === 'seller' ? sellerMenu : customerMenu;
 
  const myProducts = userRole === 'seller' ? products.filter(p => p.seller === currentUser.name) : products;
  const myOrders = userRole === 'customer' ? orders.filter(o => o.customer === currentUser.name) : (userRole === 'seller' ? orders.filter(o => products.find(p => p.name === o.items && p.seller === currentUser.name)) : orders);
 
  return (
    <div className="d-flex bg-body">
      {/* Sidebar */}
      <div className="d-none d-md-block bg-body-tertiary border-end p-3 sticky-top" style={{ width: '280px', height: '100vh' }}>
        <div className="d-flex flex-column h-100">
          <h5 className="fw-bold mb-4 text-center text-emerald text-uppercase mt-3">{userRole} PANEL</h5>
          <ul className="nav flex-column gap-1 flex-grow-1">
            {activeMenu.map((item) => (
              <li className="nav-item" key={item.id}>
                <button className={`sidebar-btn d-flex align-items-center gap-3 ${activeTab === item.id ? 'active' : 'text-body'}`} onClick={() => setActiveTab(item.id)}>
                  {item.icon} {item.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-3 border-top">
            <button className="sidebar-btn d-flex align-items-center gap-2 text-danger fw-bold" onClick={handleLogout}><FaSignOutAlt /> Sign Out</button>
          </div>
        </div>
      </div>
 
      {/* Main Content */}
      <div className="flex-grow-1" style={{ height: '100vh', overflowY: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom bg-body-tertiary sticky-top">
          <h4 className="fw-bold m-0 text-capitalize">Welcome, {currentUser.name}</h4>
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-secondary btn-sm rounded-circle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <FaMoon /> : <FaSun />}</button>
            <button className="btn btn-outline-secondary btn-sm rounded-pill px-3" onClick={() => setIsRTL(!isRTL)}><FaExchangeAlt /> {isRTL ? 'RTL' : 'LTR'}</button>
            <div className="dropdown">
              <button className="btn btn-emerald btn-sm dropdown-toggle rounded-pill px-3 d-flex align-items-center gap-2" data-bs-toggle="dropdown"><FaUserCircle size={18} /> {userRole}</button>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0"><li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}><FaSignOutAlt className="me-1"/> Sign Out</button></li></ul>
            </div>
          </div>
        </div>
 
        <div className="p-4">

          {activeTab === 'overview' && (
            <>
              <div className="row g-4 mb-4">
                <div className="col-md-3"><div className="card bg-emerald text-white border-0 shadow-sm rounded-4 p-4"><h6>{userRole === 'customer' ? 'My Orders' : 'Total Products'}</h6><h2 className="fw-bold m-0">{userRole === 'customer' ? myOrders.length : myProducts.length}</h2></div></div>
                <div className="col-md-3"><div className="card bg-navy text-white border-0 shadow-sm rounded-4 p-4"><h6>Total Revenue</h6><h2 className="fw-bold m-0">₹{userRole === 'admin' ? '4.5L' : userRole === 'seller' ? '1.2L' : myOrders.reduce((acc, o) => acc + o.total, 0).toLocaleString('en-IN')}</h2></div></div>
                <div className="col-md-3"><div className="card bg-warning text-dark border-0 shadow-sm rounded-4 p-4"><h6>{userRole === 'customer' ? 'Items in Cart' : 'Pending Orders'}</h6><h2 className="fw-bold m-0">{userRole === 'customer' ? '0' : '3'}</h2></div></div>
                <div className="col-md-3"><div className="card bg-info text-white border-0 shadow-sm rounded-4 p-4"><h6>{userRole === 'admin' ? 'Total Users' : 'Account Status'}</h6><h2 className="fw-bold m-0">{userRole === 'admin' ? '1,240' : 'Active'}</h2></div></div>
              </div>
 
              <div className="row g-4">
                <div className="col-lg-7">
                  <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-header bg-body-tertiary border-bottom py-3"><h6 className="m-0 fw-bold">Recent Orders</h6></div>
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">
                        <thead className="table-light"><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
                        <tbody>
                          {myOrders.slice(0, 4).map(o => (
                            <tr key={o.id}>
                              <td className="fw-bold">{o.id}</td><td>{o.customer}</td><td>₹{o.total.toLocaleString('en-IN')}</td>
                              <td><span className={`badge ${o.status === 'Delivered' ? 'bg-success' : 'bg-warning text-dark'}`}>{o.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="card border-0 shadow-sm rounded-4 h-100">
                    <div className="card-header bg-body-tertiary border-bottom py-3"><h6 className="m-0 fw-bold">Quick Links</h6></div>
                    <div className="card-body d-flex flex-column gap-3 justify-content-center">
                      {userRole === 'customer' && <button className="btn btn-outline-primary rounded-pill py-2 fw-bold" onClick={() => navigate('/')}>Continue Shopping</button>}
                      {userRole === 'seller' && <button className="btn btn-outline-success rounded-pill py-2 fw-bold" onClick={() => setActiveTab('add-product')}>Add New Product</button>}
                      <button className="btn btn-outline-dark rounded-pill py-2 fw-bold" onClick={() => setActiveTab('profile')}>Update Profile</button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'profile' && (
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="card border-0 shadow-sm rounded-4 p-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold m-0">My Profile Details</h5>
                    <FaUser className="text-emerald fs-4" />
                  </div>
                  <form onSubmit={handleUpdateProfile}>
                    <div className="row g-3">
                      <div className="col-md-6"><label className="small fw-bold">Full Name</label><input type="text" className="form-control" value={editProfile.name} onChange={e => setEditProfile({...editProfile, name: e.target.value})} /></div>
                      <div className="col-md-6"><label className="small fw-bold">Email Address</label><input type="email" className="form-control" value={editProfile.email} onChange={e => setEditProfile({...editProfile, email: e.target.value})} /></div>
                      <div className="col-md-6"><label className="small fw-bold">Phone Number</label><input type="text" className="form-control" value={editProfile.phone} onChange={e => setEditProfile({...editProfile, phone: e.target.value})} /></div>
                      <div className="col-md-6"><label className="small fw-bold">Role</label><input type="text" className="form-control" value={userRole.toUpperCase()} disabled /></div>
                      {userRole === 'customer' && (
                         <div className="col-12"><label className="small fw-bold">Delivery Address</label><textarea className="form-control" rows="2" value={editProfile.address} onChange={e => setEditProfile({...editProfile, address: e.target.value})}></textarea></div>
                      )}
                    </div>
                    <button type="submit" className="btn btn-emerald mt-4 w-100 fw-bold rounded-pill py-2">Save Changes</button>
                  </form>
                </div>
              </div>
            </div>
          )}
 
          {activeTab === 'add-product' && userRole === 'seller' && (
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-body-tertiary">
              <h5 className="fw-bold mb-4">Add New Product</h5>
              <form onSubmit={handleAddProduct} className="row g-3">
                <div className="col-md-6"><label className="small fw-bold">Product Name</label><input type="text" className="form-control" required onChange={e => setNewProduct({...newProduct, name: e.target.value})} /></div>
                <div className="col-md-6"><label className="small fw-bold">Price (₹)</label><input type="number" className="form-control" required onChange={e => setNewProduct({...newProduct, price: e.target.value})} /></div>
                <div className="col-md-6"><label className="small fw-bold">Image URL</label><input type="url" className="form-control" required onChange={e => setNewProduct({...newProduct, image: e.target.value})} /></div>
                <div className="col-md-6"><label className="small fw-bold">Description</label><input type="text" className="form-control" required onChange={e => setNewProduct({...newProduct, desc: e.target.value})} /></div>
                <div className="col-12 text-end mt-4"><button type="submit" className="btn btn-emerald px-5 rounded-pill fw-bold">Save Product</button></div>
              </form>
            </div>
          )}
 

          {activeTab === 'inventory' && (
            <div className="table-responsive bg-body rounded-4 shadow-sm border">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Product</th><th>Category</th><th>Price</th><th>Seller</th><th>Action</th></tr></thead>
                <tbody>
                  {myProducts.map(p => (
                    <tr key={p.id}>
                      <td><div className="d-flex align-items-center gap-3"><img src={p.image} width="50" height="50" className="rounded object-fit-cover" alt=""/><span className="fw-bold">{p.name}</span></div></td>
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
 
          {(activeTab === 'orders' || activeTab === 'my-orders') && (
            <div className="table-responsive bg-body rounded-4 shadow-sm border">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th>{userRole !== 'customer' && <th>Update</th>}</tr></thead>
                <tbody>
                  {myOrders.map(o => (
                    <tr key={o.id}>
                      <td className="fw-bold">{o.id}</td><td>{o.customer}</td><td className="small text-muted">{o.items}</td><td>₹{o.total.toLocaleString('en-IN')}</td>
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
 
          {activeTab === 'users' && userRole === 'admin' && (
            <div className="table-responsive bg-body rounded-4 shadow-sm border">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th></tr></thead>
                <tbody>
                   <tr><td className="fw-bold">Rahul Sharma</td><td>Customer</td><td>rahul@example.com</td><td><span className="badge bg-success">Active</span></td></tr>
                   <tr><td className="fw-bold">Priya Patel</td><td>Seller</td><td>priya@shopsphere.com</td><td><span className="badge bg-success">Active</span></td></tr>
                   <tr><td className="fw-bold">Amit Kumar</td><td>Seller</td><td>amit@shopsphere.com</td><td><span className="badge bg-success">Active</span></td></tr>
                </tbody>
              </table>
            </div>
          )}
 
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
 