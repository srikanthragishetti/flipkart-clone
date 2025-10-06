import { ShoppingCart, User, Search, Heart, LogOut, Package } from 'lucide-react';
import { useApp } from '../context/useApp';
//currentPage,
export default function Navbar() {
  const {
    
    setCurrentPage,
    isAuthenticated,
    currentUser,
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    handleLogout
  } = useApp();

  return (
    <nav className="bg-green-600 shadow-md text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <ShoppingCart size={29} className="text-white" />
            
            <span className="text-2xl font-bold hidden sm:block">Flipkart</span>
          </div>

          <div className="flex-1 max-w-2xl mx-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <button 
                  onClick={() => setCurrentPage('wishlist')} 
                  className="relative hover:scale-110 transition-transform"
                >
                  <Heart size={24} fill={wishlist.length > 0 ? 'currentColor' : 'none'} />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </button>
                <button 
                  onClick={() => setCurrentPage('cart')} 
                  className="relative hover:scale-110 transition-transform"
                  
                >
                  <ShoppingCart size={24} /> 
                  
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                       {cart.length} 
                    </span> 
                  )}
                </button>
                <div className="relative group">
                  <button className="flex items-center gap-2">
                    <User size={24} />
                    <span className="hidden lg:block">{currentUser?.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-xl hidden group-hover:block">
                    <button 
                      onClick={() => setCurrentPage('orders')} 
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Package size={18} />
                      My Orders
                    </button>
                    <button 
                      onClick={handleLogout} 
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-red-600"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <button 
                onClick={() => setCurrentPage('auth')} 
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 hover:text-white transition-all"
              >
                Login
              </button>
            )}
          </div>
        </div>

        <div className="md:hidden mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-800 text-sm"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}