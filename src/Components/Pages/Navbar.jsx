import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../Contexts/AuthContext';
import { useApp } from '../../Contexts/AppContext';
import ThemeToggle from '../ui/theme-toggle';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const { state } = useApp();
const wishlistCount = state.wishlist.length;
const cartCount = state.cart.length;
const subtotal = state.cart.reduce((sum, item) => sum + item.quantity, 0);


  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
    setIsUserMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-indigo-600">BlueShop</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
        
            <Link
              to="/shop"
              className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
            >
              About
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/cart"
                  className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  <span className="material-icons align-middle mr-1">shopping_cart</span>
                  
           
                  <span>Cart</span>
                  
                  {subtotal > 0 && (
                    <span className="bg-red-500 text-white text-xs font-medium rounded-full 
                                    px-1.5 py-0.5 ml-2 min-w-[18px] text-center">
                      {subtotal}
                    </span>
                  )}
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center text-gray-700 hover:text-indigo-600 px-3 py-2 
                            rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  <span className="material-icons text-base mr-1">favorite</span>
                  
                  <span>Wishlist</span>
                  
                  {wishlistCount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-medium rounded-full 
                                    px-1.5 py-0.5 ml-2 min-w-[18px] text-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                        to="/account"
                        className="flex items-center text-gray-700 hover:text-indigo-600 px-3 py-2 
                        rounded-lg text-sm font-medium transition-colors duration-200"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <span className="material-icons align-middle mr-2 text-base">person</span>
                        My Account
                      </Link>

                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-red-600 hover:text-red-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                  >
                    <span className="material-icons align-middle mr-1">admin_panel_settings</span>
                    Admin
                  </Link>
                )}

                {/* User Menu Dropdown */}
                <div className="relative">
                  <button
                    onClick={toggleUserMenu}
                    className="flex items-center text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                  >
                    <span className="material-icons align-middle mr-1">account_circle</span>
                    {user?.name || 'User'}
                    <span className="material-icons align-middle ml-1">arrow_drop_down</span>
                  </button>

                  {/* User Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                      <div className="px-4 py-2 text-xs text-gray-500 border-b">
                        Signed in as <br />
                        <span className="font-medium text-gray-900">{user?.email}</span>
                        <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                          user?.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {user?.role}
                        </span>
                      </div>
                      <Link
                        to="/account"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <span className="material-icons align-middle mr-2 text-base">person</span>
                        My Account
                      </Link>
                      <Link
                        to="/wishlist"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <span className="material-icons align-middle mr-2 text-base">favorite</span>
                        Wishlist 
               

                      </Link>
                      <Link
                        to="/cart"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <span className="material-icons align-middle mr-2 text-base">shopping_cart</span>
                        Cart
                     
                      </Link>
                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="block px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <span className="material-icons align-middle mr-2 text-base">admin_panel_settings</span>
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <span className="material-icons align-middle mr-2 text-base">logout</span>
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
               < ThemeToggle/>

              </>
            ) : (
              <>
                {/* Guest Navigation */}
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  <span className="material-icons align-middle mr-1">login</span>
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  <span className="material-icons align-middle mr-1">person_add</span>
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none focus:text-indigo-600"
            >
              <span className="material-icons">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                to="/"
                className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>

              {isAuthenticated ? (
                <>
                  {/* Mobile Authenticated Navigation */}
                  <div className="border-t pt-2">
                    <div className="px-3 py-2">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="font-medium text-gray-900">{user?.name}</p>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        user?.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user?.role}
                      </span>
                    </div>
                    <Link
                      to="/account"
                      className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-icons align-middle mr-2">person</span>
                      My Account
                    </Link>
                    <Link
                      to="/cart"
                      className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-icons align-middle mr-2">shopping_cart</span>
                      Cart
                      {subtotal > 0 && (
                    <span className="bg-red-500 text-white text-xs font-medium rounded-full 
                                    px-1.5 py-0.5 ml-2 min-w-[18px] text-center">
                      {subtotal}
                    </span>
                  )}
                    </Link>
                    <Link
                      to="/wishlist"
                      className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-icons align-middle mr-2">favorite</span>
                      Wishlist
                      {wishlistCount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-medium rounded-full 
                                    px-1.5 py-0.5 ml-2 min-w-[18px] text-center">
                      {wishlistCount}
                    </span>
                  )}
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="text-red-600 hover:text-red-700 block px-3 py-2 rounded-md text-base font-medium"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span className="material-icons align-middle mr-2">admin_panel_settings</span>
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="w-full text-left text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                    >
                      <span className="material-icons align-middle mr-2">logout</span>
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Mobile Guest Navigation */}
                  <div className="border-t pt-2">
                    <Link
                      to="/login"
                      className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-icons align-middle mr-2">login</span>
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      className="bg-indigo-600 text-white hover:bg-indigo-700 block px-3 py-2 rounded-md text-base font-medium mx-3 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-icons align-middle mr-2">person_add</span>
                      Sign Up
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(isUserMenuOpen || isMenuOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsUserMenuOpen(false);
            setIsMenuOpen(false);
          }}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;