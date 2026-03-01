import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Truck, Shield, ScrollText, ArrowLeft, Mail, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';

const Policies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'refund');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const tabs = [
    { id: 'refund', label: 'Refund Policy', icon: FileText },
    { id: 'shipping', label: 'Shipping Policy', icon: Truck },
    { id: 'privacy', label: 'Privacy Policy', icon: Shield },
    { id: 'terms', label: 'Terms of Service', icon: ScrollText }
  ];

  return (
    <>
      <Helmet>
        <title>Policies - UK Peptide Research</title>
        <meta name="description" content="Read our refund, shipping, privacy, and terms of service policies." />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/policies" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="Policies - The Peptide Company" />
        <meta property="og:description" content="Review our refund, shipping, privacy, and service policies." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/policies" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-6">
             <Link to="/" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
            </Link>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Our Policies</h1>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex flex-wrap">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-colors ${
                      activeTab === tab.id
                        ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {activeTab === 'refund' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose max-w-none"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund Policy</h2>
                  
                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Returns & Refunds</h3>
                  <p className="text-gray-700 mb-4">
                    Due to the sensitive nature of research chemicals and peptides, we have strict policies regarding returns and refunds:
                  </p>
                  
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Products cannot be returned once the seal is broken due to contamination risks</li>
                    <li>Unopened products may be returned within 14 days of delivery</li>
                    <li>Products must be in original, sealed packaging with intact tamper-evident seals</li>
                    <li>Refrigerated or frozen products cannot be returned once delivered</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Damaged or Defective Products</h3>
                  <p className="text-gray-700 mb-4">
                    If you receive a damaged or defective product:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Contact us within 48 hours of delivery with photographic evidence</li>
                    <li>We will arrange for replacement or full refund at no cost</li>
                    <li>Do not discard damaged products until instructed</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Restocking Fees</h3>
                  <p className="text-gray-700 mb-4">
                    Unopened products eligible for return may be subject to a 15% restocking fee to cover handling and quality verification costs.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Refund Processing</h3>
                  <p className="text-gray-700 mb-4">
                    Approved refunds are processed within 5-7 business days and returned to the original payment method. Shipping costs are non-refundable except in cases of our error.
                  </p>
                </motion.div>
              )}

              {activeTab === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose max-w-none"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping Policy</h2>
                  
                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Delivery Times</h3>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Standard UK Delivery: 1-2 working days</li>
                    <li>Express Next-Day Delivery: Available for orders placed before 2 PM GMT</li>
                    <li>Orders placed after 2 PM will be dispatched the following business day</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Shipping Costs</h3>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Standard Shipping: £9.99</li>
                    <li>Free Shipping: On orders over £100</li>
                    <li>Express Next-Day: £14.99</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Temperature-Controlled Shipping</h3>
                  <p className="text-gray-700 mb-4">
                    All peptides are shipped in temperature-controlled packaging with ice packs or dry ice as appropriate. Packages include temperature indicators to ensure product integrity during transit.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Tracking Information</h3>
                  <p className="text-gray-700 mb-4">
                    All orders include tracking numbers sent via email upon dispatch. You can track your order in real-time through our shipping partner's website.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Delivery Issues</h3>
                  <p className="text-gray-700 mb-4">
                    If your package is delayed, damaged, or missing, please contact us immediately. We will work with the shipping carrier to resolve the issue and ensure you receive your products.
                  </p>
                </motion.div>
              )}

              {activeTab === 'privacy' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose max-w-none"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
                  
                  <p className="text-gray-700 mb-4">
                    Last updated: {new Date().toLocaleDateString()}
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Information We Collect</h3>
                  <p className="text-gray-700 mb-4">We collect the following information:</p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Personal identification information (name, email, phone, address)</li>
                    <li>Payment information (processed securely through encrypted gateways)</li>
                    <li>Order history and product preferences</li>
                    <li>Website usage data and cookies</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">How We Use Your Information</h3>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Process and fulfill orders</li>
                    <li>Communicate about orders, products, and services</li>
                    <li>Improve our website and customer experience</li>
                    <li>Comply with legal obligations and prevent fraud</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">GDPR Compliance</h3>
                  <p className="text-gray-700 mb-4">
                    We are fully compliant with the UK General Data Protection Regulation (GDPR). You have the right to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Access your personal data</li>
                    <li>Correct inaccurate data</li>
                    <li>Request deletion of your data</li>
                    <li>Object to data processing</li>
                    <li>Data portability</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Data Security</h3>
                  <p className="text-gray-700 mb-4">
                    We implement industry-standard security measures including SSL encryption, secure servers, and regular security audits to protect your personal information.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Cookies</h3>
                  <p className="text-gray-700 mb-4">
                    We use cookies to enhance user experience, analyze website traffic, and remember your preferences. You can control cookie settings through your browser.
                  </p>
                </motion.div>
              )}

              {activeTab === 'terms' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose max-w-none"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Terms of Service</h2>
                  
                  <p className="text-gray-700 mb-4">
                    Last updated: {new Date().toLocaleDateString()}
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Research Use Only</h3>
                  <p className="text-gray-700 mb-4">
                    <strong>CRITICAL NOTICE:</strong> All products sold on this website are strictly for research purposes only. Products are NOT approved for human consumption, therapeutic use, or any application involving living subjects (human or animal) outside of approved laboratory research protocols.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Age Requirement</h3>
                  <p className="text-gray-700 mb-4">
                    By using this website and purchasing products, you confirm that you are at least 18 years of age and legally authorized to purchase research chemicals in your jurisdiction.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Authorized Purchasers</h3>
                  <p className="text-gray-700 mb-4">
                    Our products are sold exclusively to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Qualified researchers and scientists</li>
                    <li>Academic and research institutions</li>
                    <li>Licensed clinical facilities</li>
                    <li>Authorized laboratories</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Legal Compliance</h3>
                  <p className="text-gray-700 mb-4">
                    Purchasers are responsible for ensuring compliance with all applicable laws and regulations in their jurisdiction. We reserve the right to refuse service to anyone who cannot demonstrate legitimate research purposes.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Liability Disclaimer</h3>
                  <p className="text-gray-700 mb-4">
                    We are not liable for any misuse of products, adverse reactions, or damages resulting from improper handling, storage, or use. All products are sold "as is" for research purposes only.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Product Information</h3>
                  <p className="text-gray-700 mb-4">
                    While we strive for accuracy, product information and specifications are subject to change. Certificates of Analysis (COAs) provide the definitive specifications for each batch.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Intellectual Property</h3>
                  <p className="text-gray-700 mb-4">
                    All content on this website, including text, graphics, logos, and images, is the property of UK Peptide Research and protected by copyright laws.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Policies;