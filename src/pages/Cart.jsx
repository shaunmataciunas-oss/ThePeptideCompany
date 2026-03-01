import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/App';
import LazyImage from '@/components/LazyImage';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart } = useAppContext();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <>
        <Helmet>
          <title>Shopping Cart - UK Peptide Research</title>
          <meta name="description" content="Your shopping cart" />
          <link rel="canonical" href="https://thepeptidecompany.co.uk/cart" />
          
          {/* OpenGraph Tags */}
          <meta property="og:title" content="Shopping Cart - The Peptide Company" />
          <meta property="og:description" content="View your cart and proceed to checkout." />
          <meta property="og:url" content="https://thepeptidecompany.co.uk/cart" />
          <meta property="og:type" content="website" />
        </Helmet>

        <div className="min-h-screen bg-slate-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-24">
              <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
              <p className="text-gray-600 mb-8">Browse our products and add items to your cart</p>
              <Link to="/products">
                <Button className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white">
                  Browse Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart - UK Peptide Research</title>
        <meta name="description" content="Review your cart and proceed to checkout" />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/cart" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="Shopping Cart - The Peptide Company" />
        <meta property="og:description" content="Review your research peptide order." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/cart" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <div className="flex items-center space-x-6">
                    {/* Image with LazyImage */}
                    {item.images && item.images.length > 0 ? (
                      <div className="w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden">
                         <LazyImage src={item.images[0]} alt={item.name} className="w-full h-full" />
                      </div>
                    ) : item.image ? (
                        <div className="w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden">
                           <LazyImage src={item.image} alt={item.name} className="w-full h-full" />
                        </div>
                    ) : (
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex-shrink-0" />
                    )}

                    <div className="flex-1">
                      <Link to={`/product/${item.id.toString().split('-')[0]}`}>
                        <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600">{item.fullName}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                          {item.purity}
                        </span>
                        <span className="text-sm text-gray-600">Batch: {item.batch}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 bg-gray-100 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-l-lg"
                        >
                          <Minus className="w-4 h-4 text-gray-700" />
                        </button>
                        <span className="w-12 text-center font-semibold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-r-lg"
                        >
                          <Plus className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>

                      <div className="w-24 text-right">
                        <p className="text-xl font-bold text-blue-600">£{(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-sm text-gray-500">£{item.price.toFixed(2)} each</p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-700 p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <div className="mt-8 text-right">
                <Link to="/products">
                  <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">
                    Browse More Products
                  </Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">£{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-semibold">
                      {shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {subtotal < 100 && (
                    <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                      Add £{(100 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      <span>£{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white py-6 text-lg mb-4"
                >
                  Proceed to Checkout
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <Link to="/products">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>

                <div className="mt-6">
                   <Link to="/faq" className="flex items-center justify-center gap-2 text-sm text-blue-600 hover:text-blue-800">
                      <HelpCircle className="w-4 h-4" /> Shipping & Delivery FAQ
                   </Link>
                </div>

                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-xs text-yellow-800">
                    <strong>Important:</strong> All products are for research use only. Age verification required at checkout.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;