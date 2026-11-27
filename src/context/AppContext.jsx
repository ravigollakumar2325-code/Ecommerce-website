import { createContext, useState, useEffect } from 'react';
import { initialProducts, initialOrders } from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [isRTL, setIsRTL] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('customer');

  const [currentUser, setCurrentUser] = useState({ name: "Rahul Sharma", email: "rahul@example.com", address: "123 Tech Park, Bengaluru", phone: "9876543210" });

  const [toasts, setToasts] = useState([]);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [theme, isRTL]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter(t => t.id !== id)), 3000);
  };

  const login = (email, role) => {
    setIsLoggedIn(true);
    let displayName = role === 'admin' ? "Admin Manager" : role === 'seller' ? "Priya Patel" : "Rahul Sharma";
    setUser({ email: email || `${role}@shopsphere.com`, name: displayName });
    setUserRole(role);
    setCurrentUser({ ...currentUser, name: displayName, email: email || `${role}@shopsphere.com` });
    addToast(`Welcome back, ${displayName}!`, 'success');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setUserRole('customer');
    setCart([]);
    addToast('Logged out successfully.', 'info');
  };

  const updateProfile = (updatedData) => {
    setCurrentUser({ ...currentUser, ...updatedData });
    addToast('Profile updated successfully!', 'success');
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      addToast(`Increased quantity of ${product.name}`, 'info');
      setCart((prev) => prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      addToast(`${product.name} added to cart!`, 'success');
      setCart((prev) => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    addToast(`Item removed`, 'danger');
  };

  const addProduct = (newProduct) => {
    setProducts([{ ...newProduct, id: Date.now(), seller: currentUser.name }, ...products]);
    addToast('Product added successfully!', 'success');
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    addToast('Product deleted!', 'danger');
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    addToast(`Order ${id} updated to ${newStatus}`, 'info');
  };

  const placeOrder = (total) => {
    const newOrder = { id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`, customer: currentUser.name, total, status: "Processing", date: new Date().toISOString().split('T')[0], items: cart.map(c => c.name).join(', ') };
    setOrders([newOrder, ...orders]);
    setCart([]);
    addToast('Order placed successfully!', 'success');
  };

  return (
    <AppContext.Provider value={{
      theme, setTheme, isRTL, setIsRTL, isLoggedIn, user, login, logout, userRole, currentUser, updateProfile,
      toasts, addToast, cart, addToCart, removeFromCart, products, addProduct, deleteProduct, orders, updateOrderStatus, placeOrder
    }}>
      {children}
    </AppContext.Provider>
  );
};