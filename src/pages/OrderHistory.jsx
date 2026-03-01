import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Package, Download, Eye, ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import LazyImage from '@/components/LazyImage';

const OrderHistory = () => {
  const { toast } = useToast();
  const [orders] = useState(() => {
    return JSON.parse(localStorage.getItem('peptide_orders') || '[]');
  });

  const handleDownloadCOA = (orderId) => {
    toast({
      title: "COA Download",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  if (orders.length === 0) {
    return (
      <>
        <Helmet>
          <title>Order History - UK Peptide Research</title>
          <meta name="description" content="View your order history" />
          <link rel="canonical" href="https://thepeptidecompany.co.uk/order-history" />
          
          {/* OpenGraph Tags */}
          <meta property="og:title" content="Order History - The Peptide Company" />
          <meta property="og:description" content="Track your past orders and download documentation." />
          <meta property="og:url" content="https://thepeptidecompany.co.uk/order-history" />
          <meta property="og:type" content="website" />
        </Helmet>

        <div className="min-h-screen bg-slate-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-24">
              <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">No orders yet</h2>
              <p className="text-gray-600 mb-6">Your order history will appear here</p>
              <Link to="/products">
                 <Button>Browse Products</Button>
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
        <title>Order History - UK Peptide Research</title>
        <meta name="description" content="View your complete order history and download COAs" />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/order-history" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="Order History - The Peptide Company" />
        <meta property="og:description" content="Track your past orders and download documentation." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/order-history" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-6 flex justify-between items-center">
             <Link to="/products" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
              <ArrowLeft className="w-4 h-4 mr-1" /> Continue Shopping
            </Link>
             <Link to="/contact" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
              <Mail className="w-4 h-4 mr-1" /> Order Support
            </Link>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-8">Order History</h1>

          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Order {order.id}</h3>
                    <p className="text-sm text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {order.status}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.name} × {item.quantity}</span>
                      <span className="font-semibold text-gray-900">£{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-2xl font-bold text-blue-600">£{order.total.toFixed(2)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleDownloadCOA(order.id)}
                      variant="outline"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download COA
                    </Button>
                    <Link to="/contact">
                      <Button
                        variant="outline"
                        className="border-gray-300"
                      >
                         Need Help?
                      </Button>
                    </Link>
                    <Button
                      onClick={() => toast({
                        title: "Order Details",
                        description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
                      })}
                      className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
           <div className="mt-8 text-center">
             <Link to="/cart">
               <Button variant="ghost">Return to Cart</Button>
             </Link>
           </div>
        </div>
      </div>
    </>
  );
};

export default OrderHistory;