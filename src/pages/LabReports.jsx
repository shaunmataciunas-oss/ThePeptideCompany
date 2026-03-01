import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Search, FileText, Filter, ArrowLeft, Mail, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import LazyImage from '@/components/LazyImage';

const LabReports = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const coaReports = [
    { id: 1, product: 'BPC-157', batch: 'BPC-2024-001', date: '2024-01-15', purity: '99.2%', category: 'Research' },
    { id: 2, product: 'TB-500', batch: 'TB5-2024-002', date: '2024-01-18', purity: '98.8%', category: 'Clinical' },
    { id: 3, product: 'Ipamorelin', batch: 'IPA-2024-003', date: '2024-01-20', purity: '99.5%', category: 'Research' },
    { id: 4, product: 'CJC-1295', batch: 'CJC-2024-004', date: '2024-01-22', purity: '98.9%', category: 'Research' },
    { id: 5, product: 'Sermorelin', batch: 'SER-2024-005', date: '2024-01-25', purity: '99.1%', category: 'Clinical' },
    { id: 6, product: 'Melanotan II', batch: 'MT2-2024-006', date: '2024-01-27', purity: '98.5%', category: 'Research' },
    { id: 7, product: 'PT-141', batch: 'PT1-2024-007', date: '2024-01-29', purity: '99.3%', category: 'Clinical' },
    { id: 8, product: 'GHK-Cu', batch: 'GHK-2024-008', date: '2024-02-01', purity: '98.7%', category: 'Research' },
    { id: 9, product: 'Thymosin Alpha-1', batch: 'TA1-2024-009', date: '2024-02-03', purity: '99.4%', category: 'Clinical' },
    { id: 10, product: 'Epithalon', batch: 'EPI-2024-010', date: '2024-02-05', purity: '99.0%', category: 'Research' }
  ];

  const filteredReports = coaReports.filter(report => {
    const matchesSearch = report.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.batch.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (report) => {
    toast({
      title: "COA Download",
      description: `Downloading COA for ${report.product} (${report.batch})...`,
    });
  };

  const handleBulkDownload = () => {
    toast({
      title: "Bulk Download",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Lab Reports & COAs - UK Peptide Research</title>
        <meta name="description" content="Download Certificates of Analysis for all our peptide products. Full transparency and compliance documentation." />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/lab-reports" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="Lab Reports & COAs - The Peptide Company" />
        <meta property="og:description" content="Access and download Certificates of Analysis for all peptide batches. Verified purity and quality assurance." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69" />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/lab-reports" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-6">
             <Link to="/products" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Products
            </Link>
          </div>

          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Lab Reports & COAs</h1>
              <p className="text-lg text-gray-600">Download Certificates of Analysis for all peptide batches</p>
            </div>
            <div className="flex gap-4 text-sm">
                <Link to="/contact" className="text-gray-500 hover:text-blue-600 flex items-center gap-1">
                   <Mail className="w-3 h-3"/> Request Specific Batch
                </Link>
                <Link to="/faq" className="text-gray-500 hover:text-blue-600 flex items-center gap-1">
                   <HelpCircle className="w-3 h-3"/> Purity FAQ
                </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by product or batch number..."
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
                <option value="all">All Categories</option>
                <option value="Research">Research</option>
                <option value="Clinical">Clinical</option>
              </select>

              <Button
                onClick={handleBulkDownload}
                className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white"
              >
                <Download className="w-5 h-5 mr-2" />
                Bulk Download
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-teal-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Batch ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Purity</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredReports.map((report, index) => (
                    <motion.tr
                      key={report.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-blue-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link to="/products" className="flex items-center space-x-2 group">
                          <FileText className="w-5 h-5 text-blue-600 group-hover:text-blue-800" />
                          <span className="font-semibold text-gray-900 group-hover:text-blue-600">{report.product}</span>
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{report.batch}</td>
                      <td className="px-6 py-4 text-gray-700">{new Date(report.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-semibold">
                          {report.purity}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{report.category}</td>
                      <td className="px-6 py-4">
                        <Button
                          onClick={() => handleDownload(report)}
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredReports.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-600 text-lg">No reports found matching your criteria.</p>
            </div>
          )}
          
          <div className="mt-8 text-center">
             <p className="text-gray-600 mb-4">Can't find what you're looking for?</p>
             <Link to="/contact">
               <Button variant="outline">Contact Our Lab Team</Button>
             </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default LabReports;