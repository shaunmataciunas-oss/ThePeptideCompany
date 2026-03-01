import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, Lock, Microscope, Building2, GraduationCap, CheckCircle, FileText, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';

const HomePage = () => {
  const categories = [
    {
      icon: Microscope,
      title: 'For Researchers',
      description: 'High-purity peptides for cutting-edge scientific research',
      link: '/products?category=research',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Building2,
      title: 'For Clinics',
      description: 'Medical-grade peptides with full compliance documentation',
      link: '/products?category=clinical',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: GraduationCap,
      title: 'For Institutions',
      description: 'Bulk orders and custom synthesis for academic institutions',
      link: '/products?category=institutional',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const featuredProducts = [
    { 
      id: 11, 
      name: 'BPC-157', 
      purity: '99.0%+', 
      price: 'From £19.99', 
      image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/38c8cefa66556d5d486648be6b94961d.jpg',
      variations: [
        { label: '10mg', price: '£19.99' },
        { label: '15mg', price: '£24.99' }
      ]
    },
    { id: 2, name: 'TB-500', purity: '98.8%', price: '£94.99', image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7' },
    { id: 3, name: 'Ipamorelin', purity: '99.5%', price: '£79.99', image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7' },
    { id: 4, name: 'CJC-1295', purity: '98.9%', price: '£84.99', image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7' }
  ];

  const faqs = [
    {
      question: 'Are your peptides legal in the UK?',
      answer: 'All our peptides are legal for research purposes in the UK. They are not approved for human consumption.'
    },
    {
      question: 'What purity levels do you guarantee?',
      answer: 'All peptides are minimum 98% purity, with most exceeding 99%. Each batch includes a Certificate of Analysis.'
    },
    {
      question: 'How quickly can you ship?',
      answer: 'Orders placed before 2 PM are dispatched same day. UK delivery is 1-2 working days with tracked shipping.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>The Peptide Company - Premium Medical-Grade Peptides</title>
        <meta name="description" content="Leading UK supplier of research-grade peptides. 98%+ purity, full COA documentation, compliant supply for researchers, clinics, and institutions." />
        <meta property="og:site_name" content="The Peptide Company" />
        <meta property="og:title" content="The Peptide Company - Premium Medical-Grade Peptides" />
        <meta property="og:description" content="Leading UK supplier of research-grade peptides. 98%+ purity, full COA documentation." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1701848055770-effbdb148e15" />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LazyImage 
            src="https://images.unsplash.com/photo-1701848055770-effbdb148e15" 
            alt="Laboratory Research Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-teal-900/85 to-slate-900/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 bg-yellow-400/20 border border-yellow-400/50 rounded-full">
              <p className="text-yellow-300 text-sm font-semibold">⚠️ FOR RESEARCH USE ONLY - NOT FOR HUMAN CONSUMPTION</p>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
                Premium Medical-Grade Peptides
              </span>
              <br />
              <span className="text-white text-4xl md:text-5xl">for UK Research</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Certified purity. Full compliance. Trusted by leading UK research institutions and clinical facilities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-8 py-6 text-lg">
                  Browse Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-6 text-lg">
                  Request Bulk Quote
                </Button>
              </Link>
            </div>
            
            <div className="mt-8">
               <Link to="/locations" className="text-blue-200 hover:text-white flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                  <MapPin className="w-4 h-4"/> Now delivering to 500+ locations across the UK
               </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <Shield className="w-12 h-12 text-blue-600 mb-3" />
              <h3 className="font-bold text-gray-900">UK Compliant</h3>
              <p className="text-sm text-gray-600">Full regulatory compliance</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <Award className="w-12 h-12 text-teal-600 mb-3" />
              <h3 className="font-bold text-gray-900">98%+ Purity</h3>
              <p className="text-sm text-gray-600">Certified by third-party labs</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <Lock className="w-12 h-12 text-purple-600 mb-3" />
              <h3 className="font-bold text-gray-900">Secure Payment</h3>
              <p className="text-sm text-gray-600">Encrypted transactions</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center"
            >
              <Link to="/lab-reports" className="group flex flex-col items-center">
                <FileText className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 group-hover:text-green-700">Full COA</h3>
                <p className="text-sm text-gray-600">Every batch documented</p>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Who We Serve</h2>
            <p className="text-xl text-gray-600">Tailored solutions for every research need</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={category.link}>
                  <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                    <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-6`}>
                      <category.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{category.title}</h3>
                    <p className="text-gray-600 mb-6">{category.description}</p>
                    <div className="flex items-center text-blue-600 font-semibold">
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">Our most popular research peptides</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-teal-100 flex items-center justify-center relative">
                      <LazyImage 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover opacity-80"
                      />
                      {product.variations && (
                        <div className="absolute bottom-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded shadow z-10">
                          {product.variations.length} Options
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                          {product.purity}
                        </span>
                      </div>
                      
                      {product.variations ? (
                        <div className="mb-4 flex-1">
                          <p className="text-sm text-gray-500 font-medium mb-2">Available Options:</p>
                          <div className="space-y-1">
                            {product.variations.map((v, i) => (
                              <div key={i} className="flex justify-between text-sm items-center bg-gray-50 px-2 py-1 rounded">
                                <span className="text-gray-700 font-medium">{v.label}</span>
                                <span className="font-bold text-blue-600">{v.price}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-2xl font-bold text-blue-600 mb-4 flex-1">{product.price}</p>
                      )}
                      
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white mt-auto">
                        View Product
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-6 text-lg">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Locations Banner */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute inset-0">
            <LazyImage 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80" 
              alt="Background map"
              className="w-full h-full object-cover opacity-20"
            />
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
             <MapPin className="w-16 h-16 text-teal-400 mx-auto mb-6"/>
             <h2 className="text-3xl md:text-5xl font-bold mb-6">Serving 500+ Locations Across the UK</h2>
             <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
               From London to Aberdeen, we provide next-day delivery of research peptides to institutions nationwide.
             </p>
             <Link to="/locations">
               <Button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-6 text-lg font-bold">
                 Find Your Location
                 <ArrowRight className="ml-2 w-5 h-5" />
               </Button>
             </Link>
         </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-teal-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Have Questions?</h2>
            <p className="text-xl text-blue-100">Quick answers to common queries</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
              >
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                    <p className="text-blue-100">{faq.answer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/faq">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-6 text-lg">
                View All FAQs
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Mail className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Need Bulk Orders?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Contact our team for institutional pricing, custom synthesis, and dedicated account management.
            </p>
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-8 py-6 text-lg">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;