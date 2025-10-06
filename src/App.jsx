import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Auth from './components/Auth';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Wishlist from './components/Wishlist';
import Orders from './components/Orders';

function AppContent() {
  const { currentPage } = useApp();

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage !== 'auth' && <Navbar />}
      
      {currentPage === 'home' && <Home />}
      {currentPage === 'auth' && <Auth />}
      {currentPage === 'cart' && <Cart />}
      {currentPage === 'checkout' && <Checkout />}
      {currentPage === 'wishlist' && <Wishlist />}
      {currentPage === 'orders' && <Orders />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}