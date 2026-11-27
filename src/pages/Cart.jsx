import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { FaTrash, FaArrowLeft } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { indianAddresses } from '../data/mockData';
 
const Cart = () => {
  const { cart, removeFromCart, placeOrder } = useContext(AppContext);
  const [address, setAddress] = useState(indianAddresses[0]);
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
 
  const handleCheckout = () => {
    placeOrder(total);
    navigate('/dashboard'); 
  };
 
  return (
    <div className="container py-5 min-vh-100">
      <Link to="/" className="text-muted text-decoration-none mb-4 d-inline-block fw-bold"><FaArrowLeft /> Continue Shopping</Link>
      <h2 className="fw-bold mb-4">Your Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <div className="text-center py-5 bg-body-tertiary rounded-4 shadow-sm">
          <h4 className="text-muted mb-3">Your cart is empty.</h4>
          <Link to="/" className="btn btn-dark px-4 rounded-pill">Explore Products</Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cart.map((item) => (
              <div key={item.id} className="card mb-3 border-0 shadow-sm rounded-4">
                <div className="row g-0 align-items-center p-3">
                  <div className="col-3 col-md-2">
                    <img src={item.image} className="img-fluid rounded-3" alt={item.name} style={{ height: '80px', width: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="col-5 col-md-6 ps-3">
                    <h5 className="fw-bold mb-1">{item.name}</h5>
                    <span className="badge bg-secondary">{item.category}</span>
                    <p className="text-muted small mb-0 mt-1">Qty: {item.quantity}</p>
                  </div>
                  <div className="col-4 col-md-4 d-flex justify-content-between align-items-center">
                    <span className="fs-5 fw-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    <button className="btn btn-outline-danger btn-sm border-0" onClick={() => removeFromCart(item.id)}><FaTrash /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-body-tertiary">
              <h5 className="fw-bold mb-4">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2"><span>Subtotal</span><span>₹{total.toLocaleString('en-IN')}</span></div>
              <div className="d-flex justify-content-between mb-2"><span>Delivery</span><span className="text-success fw-bold">Free</span></div>
              <hr />
              <div className="d-flex justify-content-between mb-4 fs-4 fw-bold"><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div>
              
              <div className="mb-4">
                <label className="form-label small fw-bold">Delivery Address (India):</label>
                <select className="form-select bg-light border-0" onChange={(e) => setAddress(e.target.value)}>
                  {indianAddresses.map((addr, i) => <option key={i}>{addr}</option>)}
                </select>
              </div>
 
              <button className="btn btn-primary w-100 fw-bold py-3 rounded-pill fs-5 shadow-sm" onClick={handleCheckout}>Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Cart;
 