import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, CreditCard, Truck, FileText, AlertTriangle, ArrowLeft, Mail, FileQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/App';
import { useToast } from '@/components/ui/use-toast';
import LazyImage from '@/components/LazyImage';

const Checkout = () => {
  const { cart, clearCart, user } = useAppContext();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    shipping: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postcode: '',
      country: 'United Kingdom'
    },
    billing: {
      sameAsShipping: true,
      fullName: '',
      address: '',
      city: '',
      postcode: '',
      country: 'United Kingdom'
    },
    ageVerification: false,
    researchUse: false
  });

  const steps = [
    { number: 1, title: 'Shipping', icon: Truck },
    { number: 2, title: 'Billing', icon: FileText },
    { number: 3, title: 'Verification', icon: AlertTriangle },
    { number: 4, title: 'Payment', icon: CreditCard },
    { number: 5, title: 'Review', icon: CheckCircle }
  ];

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        const { fullName, email, phone, address, city, postcode } = formData.shipping;
        return fullName && email && phone && address && city && postcode;
      case 2:
        if (formData.billing.sameAsShipping) return true;
        const billing = formData.billing;
        return billing.fullName && billing.address && billing.city && billing.postcode;
      case 3:
        return formData.ageVerification && formData.researchUse;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      toast({
        title: "Incomplete Information",
        description: "Please fill in all required fields before proceeding.",
        variant: "destructive"
      });
      return;
    }
    setCurrentStep(prev => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handlePlaceOrder = () => {
    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart,
      total: total,
      shipping: formData.shipping,
      billing: formData.billing.sameAsShipping ? formData.shipping : formData.billing,
      status: 'Processing'
    };

    const existingOrders = JSON.parse(localStorage.getItem('peptide_orders') || '[]');
    localStorage.setItem('peptide_orders', JSON.stringify([...existingOrders, order]));

    clearCart();
    toast({
      title: "Order Placed Successfully!",
      description: `Order number: ${order.id}`,
    });
    navigate('/order-history');
  };

  return (
    <>
      <Helmet>
        <title>Checkout - UK Peptide Research</title>
        <meta name="description" content="Complete your order securely" />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/checkout" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="Checkout - The Peptide Company" />
        <meta property="og:description" content="Securely checkout your research materials." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/checkout" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-6">
             <Link to="/products" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
              <ArrowLeft className="w-4 h-4 mr-1" /> Continue Shopping
            </Link>
          </div>

          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        currentStep >= step.number
                          ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      } transition-all duration-300`}
                    >
                      <step.icon className="w-6 h-6" />
                    </div>
                    <span className={`mt-2 text-sm font-semibold ${
                      currentStep >= step.number ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      currentStep > step.number ? 'bg-gradient-to-r from-blue-600 to-teal-500' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                {/* Step 1: Shipping */}
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Information</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name *</label>
                        <input
                          type="text"
                          value={formData.shipping.fullName}
                          onChange={(e) => handleInputChange('shipping', 'fullName', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Email *</label>
                        <input
                          type="email"
                          value={formData.shipping.email}
                          onChange={(e) => handleInputChange('shipping', 'email', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Phone *</label>
                        <input
                          type="tel"
                          value={formData.shipping.phone}
                          onChange={(e) => handleInputChange('shipping', 'phone', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          placeholder="+44 20 1234 5678"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Address *</label>
                        <input
                          type="text"
                          value={formData.shipping.address}
                          onChange={(e) => handleInputChange('shipping', 'address', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          placeholder="123 Research Park"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">City *</label>
                        <input
                          type="text"
                          value={formData.shipping.city}
                          onChange={(e) => handleInputChange('shipping', 'city', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          placeholder="London"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Postcode *</label>
                        <input
                          type="text"
                          value={formData.shipping.postcode}
                          onChange={(e) => handleInputChange('shipping', 'postcode', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          placeholder="W1A 1AA"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Billing */}
                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Billing Information</h2>
                    <label className="flex items-center space-x-3 mb-6 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.billing.sameAsShipping}
                        onChange={(e) => handleInputChange('billing', 'sameAsShipping', e.target.checked)}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-gray-900 font-semibold">Same as shipping address</span>
                    </label>

                    {!formData.billing.sameAsShipping && (
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name *</label>
                          <input
                            type="text"
                            value={formData.billing.fullName}
                            onChange={(e) => handleInputChange('billing', 'fullName', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Address *</label>
                          <input
                            type="text"
                            value={formData.billing.address}
                            onChange={(e) => handleInputChange('billing', 'address', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">City *</label>
                          <input
                            type="text"
                            value={formData.billing.city}
                            onChange={(e) => handleInputChange('billing', 'city', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Postcode *</label>
                          <input
                            type="text"
                            value={formData.billing.postcode}
                            onChange={(e) => handleInputChange('billing', 'postcode', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Step 3: Verification */}
                {currentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Age & Compliance Verification</h2>
                    <div className="space-y-6">
                      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                        <div className="flex items-start">
                          <AlertTriangle className="w-6 h-6 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                          <div>
                            <p className="font-bold text-yellow-800 mb-2">Important Legal Notice</p>
                            <p className="text-sm text-yellow-700">
                              By proceeding with this purchase, you acknowledge and agree that all products are strictly for research purposes only and not intended for human consumption.
                            </p>
                          </div>
                        </div>
                      </div>

                      <label className="flex items-start space-x-3 cursor-pointer p-4 border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-colors">
                        <input
                          type="checkbox"
                          checked={formData.ageVerification}
                          onChange={(e) => setFormData(prev => ({ ...prev, ageVerification: e.target.checked }))}
                          className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">Age Verification *</p>
                          <p className="text-sm text-gray-600">I confirm that I am 18 years of age or older and legally authorized to purchase these products.</p>
                        </div>
                      </label>

                      <label className="flex items-start space-x-3 cursor-pointer p-4 border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-colors">
                        <input
                          type="checkbox"
                          checked={formData.researchUse}
                          onChange={(e) => setFormData(prev => ({ ...prev, researchUse: e.target.checked }))}
                          className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">Research Use Acknowledgment *</p>
                          <p className="text-sm text-gray-600">I confirm that these products are being purchased for legitimate research purposes only and will not be used for human consumption or any prohibited purposes.</p>
                        </div>
                      </label>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Payment */}
                {currentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center">
                      <CreditCard className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                      <p className="text-lg font-semibold text-gray-900 mb-2">Stripe Payment Integration</p>
                      <p className="text-gray-600">Payment processing placeholder - integration ready</p>
                    </div>
                    
                    <div className="mt-8">
                       <Link to="/policies?tab=shipping" className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600">
                          <FileQuestion className="w-4 h-4"/> Payment & Shipping Policies
                       </Link>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Review */}
                {currentStep === 5 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Order</h2>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Shipping Address</h3>
                        <p className="text-gray-700">{formData.shipping.fullName}</p>
                        <p className="text-gray-700">{formData.shipping.address}</p>
                        <p className="text-gray-700">{formData.shipping.city}, {formData.shipping.postcode}</p>
                        <p className="text-gray-700">{formData.shipping.email}</p>
                      </div>

                      <div className="border-t pt-4">
                        <h3 className="font-bold text-gray-900 mb-4">Order Items</h3>
                        {cart.map(item => (
                          <div key={item.id} className="flex justify-between text-gray-700 mb-2">
                            <span>{item.name} × {item.quantity}</span>
                            <span>£{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                          <strong>Final Disclaimer:</strong> All products are for research use only. Not for human consumption.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {currentStep > 1 && (
                    <Button onClick={handleBack} variant="outline">
                      Back
                    </Button>
                  )}
                  <div className="flex-1" />
                  {currentStep < 5 ? (
                    <Button
                      onClick={handleNext}
                      className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white"
                    >
                      Continue
                    </Button>
                  ) : (
                    <Button
                      onClick={handlePlaceOrder}
                      className="bg-gradient-to-r from-green-600 to-teal-500 hover:from-green-700 hover:to-teal-600 text-white"
                    >
                      Place Order
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.name} × {item.quantity}</span>
                      <span className="font-semibold text-gray-900">£{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-semibold">£{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Shipping</span>
                      <span className="font-semibold">{shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2">
                      <span>Total</span>
                      <span>£{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t">
                  <p className="text-sm text-gray-600 mb-2">Need help with checkout?</p>
                   <Link to="/contact" className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800">
                      <Mail className="w-4 h-4" /> Contact Support
                   </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;