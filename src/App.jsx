import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import Preloader from '@/components/Preloader';
import CookieBanner from '@/components/CookieBanner';
import HomePage from '@/pages/HomePage';
import ProductCatalog from '@/pages/ProductCatalog';
import ProductDetail from '@/pages/ProductDetail';
import IpamorelinDetail from '@/pages/IpamorelinDetail';
import LabReports from '@/pages/LabReports';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import OrderHistory from '@/pages/OrderHistory';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';
import Policies from '@/pages/Policies';
import LocationPage from '@/pages/LocationPage';
import LocationsHub from '@/pages/LocationsHub';
import { Toaster } from '@/components/ui/toaster';

// Global State Context
const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('peptide_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('peptide_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAgeVerified, setIsAgeVerified] = useState(() => {
    return localStorage.getItem('age_verified') === 'true';
  });

  const [showAgeModal, setShowAgeModal] = useState(!isAgeVerified);

  useEffect(() => {
    localStorage.setItem('peptide_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('peptide_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('peptide_user');
    }
  }, [user]);

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleAgeVerification = (verified) => {
    if (verified) {
      setIsAgeVerified(true);
      localStorage.setItem('age_verified', 'true');
      setShowAgeModal(false);
    }
  };

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const contextValue = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    user,
    login,
    logout,
    isAgeVerified
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Auto Trading Machine Ltd (Trading As: The Peptide Company)",
    "url": "https://thepeptidecompany.co.uk",
    "logo": "https://thepeptidecompany.co.uk/favicon.svg",
    "description": "Premium medical-grade peptides for UK research institutions, clinics, and laboratories.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "34 Hazelwood Road",
      "addressLocality": "Bolton",
      "postalCode": "BL1 6ER",
      "addressCountry": "UK"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "0800 288 8623",
      "contactType": "Customer Service",
      "email": "info@thepeptidecompany.co.uk",
      "areaServed": "GB",
      "availableLanguage": "English"
    },
    "sameAs": [
      "https://www.facebook.com/ukpeptideresearch",
      "https://twitter.com/ukpeptides",
      "https://www.instagram.com/ukpeptideresearch",
      "https://www.linkedin.com/company/uk-peptide-research"
    ]
  };

  return (
    <AppContext.Provider value={contextValue}>
      <Router>
        <Helmet>
          <title>The Peptide Company - Premium Medical-Grade Peptides</title>
          <meta name="description" content="Premium medical-grade peptides for UK research institutions, clinics, and laboratories. Certified purity, full COA documentation, compliant supply." />
          <script type="application/ld+json">
            {JSON.stringify(organizationSchema)}
          </script>
        </Helmet>
        
        <Preloader />
        
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Navigation />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductCatalog />} />
              <Route path="/product/ipamorelin" element={<IpamorelinDetail />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/lab-reports" element={<LabReports />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-history" element={<OrderHistory />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/policies" element={<Policies />} />
              
              {/* Location Routes */}
              <Route path="/locations" element={<LocationsHub />} />
              <Route path="/location/:locationSlug" element={<LocationPage />} />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <CookieBanner />
          <AgeVerificationModal 
            isOpen={showAgeModal} 
            onVerify={handleAgeVerification} 
          />
          <Toaster />
        </div>
      </Router>
    </AppContext.Provider>
  );
}

export default App;