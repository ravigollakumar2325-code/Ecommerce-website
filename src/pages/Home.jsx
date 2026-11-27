import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { FaTruck, FaUndo, FaShieldAlt, FaBox, FaLaptop, FaHeadphones, FaCamera, FaClock } from 'react-icons/fa';
 
const Home = () => {
  const { products } = useContext(AppContext);
 
  return (
    <div className="bg-body">
      {/* 1. HERO SECTION */}
      <div
        className="position-relative d-flex align-items-center"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1920&auto=format&fit=crop')",
          backgroundSize: 'cover', backgroundPosition: 'center', height: '60vh', minHeight: '450px'
        }}
      >
        <div className="container text-white pb-5">
          <h1 className="display-3 fw-bold mb-3 lh-sm" style={{ fontFamily: 'serif' }}>
            Elevate Your <br /> Shopping Experience.
          </h1>
          <p className="lead fs-4 mb-4 fw-medium" style={{ maxWidth: '600px' }}>
            Discover premium tech, audio, and lifestyle products curated just for you.
          </p>
          <a href="#products" className="btn btn-warning btn-lg px-5 rounded-pill fw-bold text-dark shadow">Shop Now</a>
        </div>
      </div>
 
      {/* 2. SERVICES SECTION (Matching Navbar link id="services") */}
      <div className="container py-5" id="services">
        <h3 className="fw-bold text-center mb-4">Our Services</h3>
        <div className="row g-3">
          <div className="col-md-3"><div className="bg-body p-4 rounded-4 shadow-sm text-center border h-100 hover-card"><FaTruck size={30} className="text-primary mb-3"/><h6 className="fw-bold mb-1">Free Delivery</h6><small className="text-muted">Pan-India Shipping</small></div></div>
          <div className="col-md-3"><div className="bg-body p-4 rounded-4 shadow-sm text-center border h-100 hover-card"><FaUndo size={30} className="text-success mb-3"/><h6 className="fw-bold mb-1">10-Day Returns</h6><small className="text-muted">No questions asked</small></div></div>
          <div className="col-md-3"><div className="bg-body p-4 rounded-4 shadow-sm text-center border h-100 hover-card"><FaShieldAlt size={30} className="text-warning mb-3"/><h6 className="fw-bold mb-1">Secure Payments</h6><small className="text-muted">100% protected</small></div></div>
          <div className="col-md-3"><div className="bg-body p-4 rounded-4 shadow-sm text-center border h-100 hover-card"><FaBox size={30} className="text-danger mb-3"/><h6 className="fw-bold mb-1">Genuine Products</h6><small className="text-muted">Verified sellers</small></div></div>
        </div>
      </div>
 
      {/* 3. CATEGORIES / GALLERY SECTION (Matching Navbar link id="gallery") */}
      <div className="bg-body-tertiary py-5" id="gallery">
        <div className="container">
          <h3 className="fw-bold text-center mb-4">Shop by Category</h3>
          <div className="row g-4 text-center">
            <div className="col-6 col-md-3">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden hover-card cursor-pointer">
                <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop" className="card-img-top" style={{height: '180px', objectFit: 'cover'}} alt="Electronics"/>
                <div className="card-body bg-body"><h6 className="fw-bold m-0"><FaLaptop className="me-2 text-primary"/> Electronics</h6></div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden hover-card cursor-pointer">
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop" className="card-img-top" style={{height: '180px', objectFit: 'cover'}} alt="Audio"/>
                <div className="card-body bg-body"><h6 className="fw-bold m-0"><FaHeadphones className="me-2 text-success"/> Audio</h6></div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden hover-card cursor-pointer">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop" className="card-img-top" style={{height: '180px', objectFit: 'cover'}} alt="Photography"/>
                <div className="card-body bg-body"><h6 className="fw-bold m-0"><FaCamera className="me-2 text-warning"/> Photography</h6></div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden hover-card cursor-pointer">
                <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop" className="card-img-top" style={{height: '180px', objectFit: 'cover'}} alt="Wearables"/>
                <div className="card-body bg-body"><h6 className="fw-bold m-0"><FaClock className="me-2 text-danger"/> Wearables</h6></div>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      {/* 4. PRODUCTS SECTION */}
      <div className="container py-5" id="products">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-1">Trending Products</h2>
            <p className="text-muted mb-0">Explore our best-selling items</p>
          </div>
          <select className="form-select w-auto shadow-sm border-0 bg-body-tertiary">
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Audio</option>
            <option>Photography</option>
          </select>
        </div>
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-12 col-md-6 col-lg-4 col-xl-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
 
      {/* 5. ABOUT SECTION (Matching Navbar link id="about") */}
      <div className="bg-body-tertiary py-5" id="about">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-md-6">
              <h3 className="fw-bold mb-4" style={{fontFamily: 'serif'}}>About ShopSphere Pro</h3>
              <p className="lead text-muted mb-4">We are India's premier online destination for premium electronics, cutting-edge gadgets, and lifestyle accessories.</p>
              <p className="text-muted mb-4">Founded with a vision to bring high-quality global products to Indian consumers, we ensure 100% genuine items, secure payments, and lightning-fast delivery right to your doorstep. Whether you are a tech enthusiast or a casual shopper, we have something extraordinary for you.</p>
              <div className="d-flex gap-4">
                <div><h4 className="fw-bold text-primary mb-0">50K+</h4><small className="text-muted">Happy Customers</small></div>
                <div><h4 className="fw-bold text-success mb-0">10K+</h4><small className="text-muted">Products Sold</small></div>
                <div><h4 className="fw-bold text-warning mb-0">4.9/5</h4><small className="text-muted">Average Rating</small></div>
              </div>
            </div>
            <div className="col-md-6">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-lg" alt="Our Team" />
            </div>
          </div>
        </div>
      </div>
 
    </div>
  );
};
export default Home;