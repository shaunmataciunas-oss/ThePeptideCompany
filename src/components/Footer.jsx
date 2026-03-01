import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-xl mb-4">The Peptide Company</h3>
            <p className="text-sm mb-6 text-gray-400 max-w-sm">
              We are the UK's premier supplier of high-purity, laboratory-tested research peptides. 
              Dedicated to serving the scientific community with transparent quality control, 
              strict compliance, and reliable logistics for institutional and private research.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-0.5 text-teal-500 flex-shrink-0" />
                <span>34 Hazelwood Road, Bolton, BL1 6ER</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <a href="mailto:info@thepeptidecompany.co.uk" className="hover:text-white transition-colors">
                  info@thepeptidecompany.co.uk
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <a href="tel:08002888623" className="hover:text-white transition-colors">
                  0800 288 8623
                </a>
              </div>
            </div>
          </div>

          {/* Sitemap / Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Sitemap</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-teal-400 transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-gray-600" /> Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-teal-400 transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-gray-600" /> Products
                </Link>
              </li>
              <li>
                <Link to="/lab-reports" className="hover:text-teal-400 transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-gray-600" /> Lab Reports
                </Link>
              </li>
              <li>
                <Link to="/locations" className="hover:text-teal-400 transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-gray-600" /> Locations
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-teal-400 transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-gray-600" /> FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="hover:text-teal-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/order-history" className="hover:text-teal-400 transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/policies?tab=shipping" className="hover:text-teal-400 transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/policies?tab=refund" className="hover:text-teal-400 transition-colors">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/policies?tab=privacy" className="hover:text-teal-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies?tab=terms" className="hover:text-teal-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
            <p className="text-xs text-gray-500 mb-4">Stay updated with the latest research news and product availability.</p>
            <div className="flex space-x-3">
              <a href="#" className="bg-slate-800 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
                  <Facebook className="w-5 h-5" />
                  <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-blue-400 transition-all">
                  <Twitter className="w-5 h-5" />
                  <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-blue-700 transition-all">
                  <Linkedin className="w-5 h-5" />
                  <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-pink-600 transition-all">
                  <Instagram className="w-5 h-5" />
                  <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-slate-800 mt-12 pt-8">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 mb-8">
              <p className="text-xs text-yellow-500 font-bold mb-2 flex items-center">
                <span className="mr-2 text-lg">⚠️</span> 
                IMPORTANT LEGAL DISCLAIMER
              </p>
              <p className="text-xs text-gray-400 leading-relaxed">
                All products on this website are sold strictly for in-vitro laboratory research use only. They are NOT intended for human or animal consumption, diagnostic, or therapeutic purposes. 
                By purchasing, you acknowledge that you are a qualified researcher and understand the risks involved. 
                We reserve the right to deny sales to anyone we believe intends to misuse these products.
                Must be 18+ to purchase.
              </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
              <p>&copy; {new Date().getFullYear()} Auto Trading Machine Ltd (Trading As: The Peptide Company). All rights reserved.</p>
              <div className="mt-2 md:mt-0 flex gap-4">
                 <span>Company Reg: 15143462</span>
              </div>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;