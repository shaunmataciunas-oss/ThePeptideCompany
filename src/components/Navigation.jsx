import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, User, Menu, X, ChevronDown, FlaskConical, Phone } from 'lucide-react';
import { useAppContext } from '@/App';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const { cart, user, logout } = useAppContext();
  const navigate = useNavigate();
  const megaMenuRef = useRef(null);
  const userMenuRef = useRef(null);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const productCategories = {
    'For Researchers': [
      { name: 'Growth Factors', link: '/products?category=growth-factors' },
      { name: 'Cognitive Enhancement', link: '/products?category=cognitive' },
      { name: 'Metabolic Research', link: '/products?category=metabolic' },
      { name: 'Anti-Aging Studies', link: '/products?category=anti-aging' }
    ],
    'For Clinics': [
      { name: 'Therapeutic Peptides', link: '/products?category=therapeutic' },
      { name: 'Wound Healing', link: '/products?category=wound-healing' },
      { name: 'Immune Modulation', link: '/products?category=immune' },
      { name: 'Pain Management', link: '/products?category=pain' }
    ],
    'For Institutions': [
      { name: 'Bulk Orders', link: '/products?category=bulk' },
      { name: 'Custom Synthesis', link: '/products?category=custom' },
      { name: 'Reference Standards', link: '/products?category=reference' },
      { name: 'Research Kits', link: '/products?category=kits' }
    ]
  };

  const mockProducts = [
    'TB-500 + BPC-157 Stack', 'BPC-157', 'Ipamorelin', 'TB-500', 'CJC-1295', 'Sermorelin',
    'Melanotan II', 'PT-141', 'GHK-Cu', 'Thymosin Alpha-1', 'Epithalon'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setShowMegaMenu(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = mockProducts.filter(product =>
        product.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
      setSearchResults([]);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      {/* Top Bar for Contact Info */}
      <div className="bg-slate-50 border-b border-gray-100 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex justify-end">
          <a 
            href="tel:08002888623" 
            className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>0800 288 8623</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group pr-4 md:pr-6 lg:pr-8 z-50 relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent hidden sm:block">
              The Peptide Company
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 md:gap-8">
            <div className="relative" ref={megaMenuRef}>
              <button
                onMouseEnter={() => setShowMegaMenu(true)}
                className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                <span>Products</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {showMegaMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-screen max-w-4xl bg-white rounded-lg shadow-2xl p-8 -ml-32"
                    onMouseLeave={() => setShowMegaMenu(false)}
                  >
                    <div className="grid grid-cols-3 gap-8">
                      {Object.entries(productCategories).map(([category, items]) => (
                        <div key={category}>
                          <h3 className="font-bold text-gray-900 mb-4">{category}</h3>
                          <ul className="space-y-2">
                            {items.map((item) => (
                              <li key={item.name}>
                                <Link
                                  to={item.link}
                                  className="text-gray-600 hover:text-blue-600 transition-colors block"
                                  onClick={() => setShowMegaMenu(false)}
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-6 border-t flex justify-between">
                      <Link
                        to="/products"
                        className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                        onClick={() => setShowMegaMenu(false)}
                      >
                        View All Products →
                      </Link>
                      <Link
                        to="/lab-reports"
                        className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                        onClick={() => setShowMegaMenu(false)}
                      >
                        Lab Reports & COAs
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/locations" className="text-gray-700 hover:text-blue-600 transition-colors font-medium flex items-center gap-1">
              Locations
            </Link>

            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium flex items-center gap-1">
              Contact
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors font-medium">
                <span>Company</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 hidden group-hover:block">
                 <Link to="/about" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600">About Us</Link>
                 <Link to="/contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600">Contact</Link>
                 <Link to="/faq" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600">FAQ</Link>
                 <Link to="/policies" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600">Policies</Link>
              </div>
            </div>

            <Link to="/lab-reports" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Lab Reports
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-4 lg:mx-8">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search peptides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  {searchResults.map((result) => (
                    <button
                      key={result}
                      onClick={() => {
                        navigate(`/products?search=${result}`);
                        setSearchQuery('');
                        setSearchResults([]);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      {result}
                    </button>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4 md:gap-6 ml-auto lg:ml-0 z-50 relative">
            {/* Mobile-only Phone Link (Icon only) */}
            <a href="tel:08002888623" className="sm:hidden text-blue-600 p-2">
              <Phone className="w-6 h-6" />
            </a>

            <Link to="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <User className="w-6 h-6" />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                  >
                    {user ? (
                      <>
                        <div className="px-4 py-2 border-b">
                          <p className="text-sm text-gray-900 font-semibold">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                        <Link
                          to="/order-history"
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowUserMenu(false)}
                        >
                          Order History
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setShowUserMenu(false);
                          }}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => setShowUserMenu(false)}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                          Login
                        </button>
                        <button
                          onClick={() => setShowUserMenu(false)}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                          Register
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-md transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t bg-white overflow-hidden absolute w-full shadow-lg z-30"
          >
            <div className="px-6 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
              <form onSubmit={handleSearch} className="md:hidden">
                <input
                  type="text"
                  placeholder="Search peptides..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
              </form>
              <Link
                to="/products"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                All Products
              </Link>
              <Link
                to="/locations"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Locations
              </Link>
              <Link
                to="/contact"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/lab-reports"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Lab Reports
              </Link>
              <div className="pt-2">
                 <p className="text-xs font-semibold text-gray-400 mb-2 uppercase">Company</p>
                 <Link
                  to="/faq"
                  className="block text-gray-700 hover:text-blue-600 transition-colors font-medium mb-2 py-1 pl-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link
                  to="/contact"
                  className="block text-gray-700 hover:text-blue-600 transition-colors font-medium mb-2 py-1 pl-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  to="/policies"
                  className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-1 pl-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Policies
                </Link>
              </div>
              {/* Mobile Phone Link in Menu */}
              <div className="pt-4 border-t border-gray-100">
                <a 
                  href="tel:08002888623" 
                  className="flex items-center justify-center gap-2 p-3 bg-blue-50 text-blue-600 rounded-lg font-bold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Phone className="w-5 h-5" />
                  <span>Call us: 0800 288 8623</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;