import { useState } from 'react';
import AppContext from './context';
import { products, categories } from './constants';

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // products and categories moved to src/context/constants.js to avoid exporting non-component values from this file

  const addToCart = (product) => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      setCurrentPage('auth');
      return;
    }
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const toggleWishlist = (product) => {
    if (!isAuthenticated) {
      alert('Please login to add items to wishlist');
      setCurrentPage('auth');
      return;
    }
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateDiscount = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity * item.discount / 100), 0);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    setCurrentPage('home');
  };

  const filteredProducts = products.filter(p => 
    (selectedCategory === 'all' || p.category === selectedCategory) &&
    (searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const value = {
    currentPage, setCurrentPage,
    isAuthenticated, setIsAuthenticated,
    currentUser, setCurrentUser,
    users, setUsers,
    cart, setCart,
    wishlist, setWishlist,
    orders, setOrders,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    products,
    categories,
    filteredProducts,
    addToCart,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    calculateTotal,
    calculateDiscount,
    handleLogout
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};