import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
 
const ProductCard = ({ product }) => {
  const { addToCart } = useContext(AppContext);
 
  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden hover-card bg-body-tertiary">
      <div style={{ height: '220px', overflow: 'hidden' }}>
        <img src={product.image} className="w-100 h-100" alt={product.name} style={{ objectFit: 'cover' }} />
      </div>
      <div className="card-body d-flex flex-column p-4">
        <span className="badge bg-primary bg-opacity-10 text-primary mb-2 align-self-start px-2 py-1 rounded">{product.category}</span>
        <h5 className="fw-bold text-truncate mb-1">{product.name}</h5>
        <p className="text-muted small flex-grow-1 mb-3">{product.desc}</p>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="fs-5 fw-bold text-dark">₹{product.price.toLocaleString('en-IN')}</span>
          <button className="btn btn-dark btn-sm rounded-pill px-3" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;