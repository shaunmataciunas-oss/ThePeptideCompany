import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Mail, FileText, ShoppingBag, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Products',
      question: 'Are your peptides legal in the UK?',
      answer: 'Yes, all our peptides are legal for research purposes in the United Kingdom. They are sold strictly for laboratory research and are not approved for human consumption. All products comply with UK regulations governing research chemicals.'
    },
    {
      category: 'Products',
      question: 'What purity levels do you guarantee?',
      answer: 'All our peptides are minimum 98% purity, with most exceeding 99%. Each batch undergoes third-party testing and includes a Certificate of Analysis (COA) documenting the exact purity level, molecular weight, and other specifications.'
    },
    {
      category: 'Products',
      question: 'Do you provide Certificates of Analysis?',
      answer: 'Yes, every batch comes with a comprehensive Certificate of Analysis (COA) from independent third-party laboratories. COAs include purity testing, HPLC results, mass spectrometry data, and batch traceability information.'
    },
    {
      category: 'Ordering',
      question: 'What payment methods do you accept?',
      answer: 'We accept major credit cards (Visa, Mastercard, American Express) and bank transfers. All transactions are processed securely through encrypted payment gateways.'
    },
    {
      category: 'Ordering',
      question: 'Do you offer bulk discounts?',
      answer: 'Yes, we offer competitive pricing for bulk orders. For institutional purchases, research facilities, and large volume orders, please contact our sales team directly for customized pricing.'
    },
    {
      category: 'Ordering',
      question: 'Can I place a custom synthesis order?',
      answer: 'Yes, we offer custom peptide synthesis services for research institutions. Please contact us with your specifications including sequence, purity requirements, and quantity needed.'
    },
    {
      category: 'Shipping',
      question: 'How quickly can you ship?',
      answer: 'Orders placed before 2 PM GMT are dispatched the same day. Standard UK delivery is 1-2 working days with tracked shipping. Express next-day delivery is available at checkout.'
    },
    {
      category: 'Shipping',
      question: 'Do you ship internationally?',
      answer: 'Currently, we ship within the United Kingdom only. We are working on expanding our international shipping capabilities. Please check back or contact us for updates.'
    },
    {
      category: 'Shipping',
      question: 'What are your shipping costs?',
      answer: 'Standard UK shipping is £9.99. Orders over £100 qualify for free shipping. We use temperature-controlled packaging to maintain product integrity during transit.'
    },
    {
      category: 'Compliance',
      question: 'Who can purchase these products?',
      answer: 'Our products are available to qualified researchers, academic institutions, clinical facilities, and licensed laboratories. Buyers must be 18+ and acknowledge products are for research use only.'
    },
    {
      category: 'Compliance',
      question: 'What are the legal requirements for purchase?',
      answer: 'Buyers must confirm they are 18 years or older and purchasing for legitimate research purposes. Products are not for human consumption and must be handled according to proper laboratory protocols.'
    },
    {
      category: 'Compliance',
      question: 'Are these products safe for research?',
      answer: 'All products are manufactured to GMP standards and undergo rigorous quality control. However, they should only be handled by trained personnel in appropriate laboratory settings with proper safety equipment.'
    },
    {
      category: 'Technical',
      question: 'How should peptides be stored?',
      answer: 'Lyophilized peptides should be stored at -20°C protected from light and moisture. Once reconstituted, store at 2-8°C and use within the timeframe specified on the COA. Avoid repeated freeze-thaw cycles.'
    },
    {
      category: 'Technical',
      question: 'How do I reconstitute the peptides?',
      answer: 'Reconstitution protocols vary by peptide. Generally, use sterile bacteriostatic water or appropriate buffer. Detailed reconstitution instructions are provided with each product and on the COA.'
    },
    {
      category: 'Technical',
      question: 'What is the shelf life of your products?',
      answer: 'When stored properly at -20°C, lyophilized peptides typically have a shelf life of 2 years. Specific expiry dates are printed on each product label and COA.'
    }
  ];

  const categories = ['all', 'Products', 'Ordering', 'Shipping', 'Compliance', 'Technical'];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>FAQ - UK Peptide Research</title>
        <meta name="description" content="Frequently asked questions about our peptide products, ordering, shipping, compliance, and technical specifications." />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/faq" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="FAQ - The Peptide Company" />
        <meta property="og:description" content="Common questions about research peptides, shipping, and compliance." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/faq" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-gray-600">Find answers to common questions about our products and services</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
             <Link to="/products" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center justify-center gap-2">
                <ShoppingBag className="w-6 h-6 text-blue-600"/>
                <span className="text-sm font-medium text-gray-700">Browse Products</span>
             </Link>
             <Link to="/lab-reports" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center justify-center gap-2">
                <FileText className="w-6 h-6 text-blue-600"/>
                <span className="text-sm font-medium text-gray-700">Lab Reports</span>
             </Link>
             <Link to="/locations" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center justify-center gap-2">
                <MapPin className="w-6 h-6 text-blue-600"/>
                <span className="text-sm font-medium text-gray-700">Find Location</span>
             </Link>
             <Link to="/contact" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center justify-center gap-2">
                <Mail className="w-6 h-6 text-blue-600"/>
                <span className="text-sm font-medium text-gray-700">Contact Support</span>
             </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-start justify-between text-left hover:bg-blue-50 transition-colors"
                >
                  <div className="flex-1 pr-4">
                    <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded mb-2">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900">{faq.question}</h3>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-gray-600 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-gray-700">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-600 text-lg">No questions found matching your search.</p>
            </div>
          )}
          
          <div className="mt-12 text-center">
             <p className="text-gray-600 mb-4">Still have questions?</p>
             <div className="flex justify-center gap-4">
               <Link to="/contact">
                 <Button>Contact Us</Button>
               </Link>
               <Link to="/policies">
                 <Button variant="outline">View Policies</Button>
               </Link>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;