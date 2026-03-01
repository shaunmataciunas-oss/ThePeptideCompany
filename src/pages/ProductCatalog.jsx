import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Grid, List, SlidersHorizontal, Search, ChevronDown, MapPin, FileText, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/App';
import { useToast } from '@/components/ui/use-toast';
import LazyImage from '@/components/LazyImage';

const ProductCatalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('name-asc');
  const [filters, setFilters] = useState({
    application: [],
    purity: [],
    format: []
  });
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const { addToCart } = useAppContext();
  const { toast } = useToast();

  const products = [
    {
      id: 12,
      name: 'TB-500 + BPC-157 Stack',
      fullName: 'The "Wolverine" Protocol Blend',
      purity: '99.0%+',
      batch: 'MIX-2024-001',
      price: 31.99,
      format: 'Lyophilized Powder Blend',
      application: 'Research',
      description: 'Premium synergistic blend of Thymosin Beta-4 (TB-500) and Body Protection Compound-157. Formulated for advanced tissue research.',
      image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/bd16d51490d311de94ea2ce944c363b6.jpg',
      inStock: true
    },
    {
      id: 11,
      name: 'BPC-157',
      fullName: 'Body Protection Compound-157',
      purity: '99.0%+',
      batch: 'BPC-VAR-2026-01',
      price: 19.99,
      format: 'Lyophilized Powder',
      application: 'Research',
      description: 'Premium BPC-157 peptide available in 10mg and 15mg variations. High purity for research applications.',
      image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/38c8cefa66556d5d486648be6b94961d.jpg',
      inStock: true
    },
    {
      id: 3,
      name: 'Ipamorelin',
      fullName: 'Ipamorelin Acetate',
      purity: '99.5%',
      batch: 'IPA-2024-003',
      price: 24.99,
      format: 'Powder',
      application: 'Research',
      description: 'Growth hormone secretagogue for metabolic research',
      image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/9439ed612fe1909932c3b687eab45e86.jpg',
      inStock: true
    },
    {
      id: 2,
      name: 'TB-500',
      fullName: 'Thymosin Beta-4',
      purity: '98.8%',
      batch: 'TB5-2024-002',
      price: 94.99,
      format: 'Powder',
      application: 'Clinical',
      description: 'Synthetic peptide for cellular regeneration studies',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 4,
      name: 'CJC-1295',
      fullName: 'Modified GRF (1-29)',
      purity: '98.9%',
      batch: 'CJC-2024-004',
      price: 84.99,
      format: 'Powder',
      application: 'Research',
      description: 'Long-acting GHRH analog for growth studies',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 5,
      name: 'Sermorelin',
      fullName: 'Sermorelin Acetate',
      purity: '99.1%',
      batch: 'SER-2024-005',
      price: 74.99,
      format: 'Powder',
      application: 'Clinical',
      description: 'GHRH analog for endocrine research',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 6,
      name: 'Melanotan II',
      fullName: 'Melanotan II Acetate',
      purity: '98.5%',
      batch: 'MT2-2024-006',
      price: 69.99,
      format: 'Powder',
      application: 'Research',
      description: 'Melanocortin receptor agonist for dermatological research',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 7,
      name: 'PT-141',
      fullName: 'Bremelanotide',
      purity: '99.3%',
      batch: 'PT1-2024-007',
      price: 92.99,
      format: 'Solution',
      application: 'Clinical',
      description: 'Melanocortin receptor agonist for neurological research',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 8,
      name: 'GHK-Cu',
      fullName: 'Copper Peptide GHK-Cu',
      purity: '98.7%',
      batch: 'GHK-2024-008',
      price: 64.99,
      format: 'Powder',
      application: 'Research',
      description: 'Copper complex for tissue regeneration studies',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 9,
      name: 'Thymosin Alpha-1',
      fullName: 'Thymosin Alpha-1 Acetate',
      purity: '99.4%',
      batch: 'TA1-2024-009',
      price: 104.99,
      format: 'Powder',
      application: 'Clinical',
      description: 'Immunomodulatory peptide for immune system research',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    },
    {
      id: 10,
      name: 'Epithalon',
      fullName: 'Epithalon Tetrapeptide',
      purity: '99.0%',
      batch: 'EPI-2024-010',
      price: 89.99,
      format: 'Powder',
      application: 'Research',
      description: 'Telomerase activator for aging research',
      image: 'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      inStock: true
    }
  ];

  const filterOptions = {
    application: ['Research', 'Clinical', 'Institutional'],
    purity: ['95%+', '98%+', '99%+'],
    format: ['Powder', 'Solution', 'Capsule']
  };

  const filteredProducts = products
    .filter(product => {
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !product.fullName.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (filters.application.length > 0 && !filters.application.includes(product.application)) {
        return false;
      }
      if (filters.format.length > 0 && !filters.format.includes(product.format)) {
        return false;
      }
      if (filters.purity.length > 0) {
        const purityValue = parseFloat(product.purity);
        if (filters.purity.includes('99%+') && purityValue < 99) return false;
        if (filters.purity.includes('98%+') && purityValue < 98) return false;
        if (filters.purity.includes('95%+') && purityValue < 95) return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'purity-high':
          return parseFloat(b.purity) - parseFloat(a.purity);
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleFilterChange = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }));
  };

  const getProductLink = (id) => {
      if (id === 3) return "/product/ipamorelin";
      return `/product/${id}`;
  };

  return (
    <>
      <Helmet>
        <title>Product Catalog - The Peptide Company</title>
        <meta name="description" content="Browse our complete catalog of research-grade peptides. 98%+ purity, full COA documentation, UK compliant supply." />
        <meta property="og:site_name" content="The Peptide Company" />
        <meta property="og:title" content="Product Catalog - The Peptide Company" />
        <meta property="og:description" content="Browse our complete catalog of research-grade peptides. 98%+ purity, full COA documentation." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/products" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/products" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Product Catalog</h1>
              <p className="text-lg text-gray-600">Premium research-grade peptides with full compliance documentation</p>
            </div>
            <div className="flex gap-2">
                <Link to="/lab-reports" className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <FileText className="w-4 h-4"/> View Lab Reports
                </Link>
                <span className="text-gray-300">|</span>
                <Link to="/locations" className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <MapPin className="w-4 h-4"/> Find Locations
                </Link>
                <span className="text-gray-300">|</span>
                <Link to="/faq" className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <HelpCircle className="w-4 h-4"/> FAQ
                </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                  <SlidersHorizontal className="w-5 h-5 text-gray-600" />
                </div>

                {Object.entries(filterOptions).map(([category, options]) => (
                  <div key={category} className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 capitalize">{category}</h3>
                    <div className="space-y-2">
                      {options.map(option => (
                        <label key={option} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters[category].includes(option)}
                            onChange={() => handleFilterChange(category, option)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <Button
                  onClick={() => setFilters({ application: [], purity: [], format: [] })}
                  variant="outline"
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Search and Controls */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                  </div>

                  <div className="flex items-center space-x-4">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option value="name-asc">Name (A-Z)</option>
                      <option value="price-low">Price (Low-High)</option>
                      <option value="price-high">Price (High-Low)</option>
                      <option value="purity-high">Purity (High-Low)</option>
                    </select>

                    <div className="flex bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                      >
                        <Grid className="w-5 h-5 text-gray-700" />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                      >
                        <List className="w-5 h-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Products Grid/List */}
              <div className={viewMode === 'grid' ? 'grid sm:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                  >
                    <Link to={getProductLink(product.id)} className={viewMode === 'list' ? 'flex w-full' : 'block'}>
                    <div className={viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'}>
                      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-teal-100 flex items-center justify-center relative overflow-hidden group">
                        <LazyImage 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-300" 
                        />
                        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded z-10">
                          {product.purity}
                        </div>
                        <div className="absolute top-2 left-2 bg-yellow-400/90 text-yellow-900 text-xs font-semibold px-2 py-1 rounded z-10">
                          Research Use Only
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                            <p className="text-sm text-gray-600">{product.fullName}</p>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                          <div>
                            <span className="text-gray-500">Batch:</span>
                            <span className="ml-1 font-semibold text-gray-900">{product.batch}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Format:</span>
                            <span className="ml-1 font-semibold text-gray-900">{product.format}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-2xl font-bold text-blue-600">
                          {product.id === 11 || product.id === 3 ? 'From ' : ''}£{product.price.toFixed(2)}
                        </span>
                        <div className="flex gap-2">
                          <Button
                              className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white"
                            >
                              {(product.id === 11 || product.id === 12 || product.id === 3) ? 'View Options' : 'Add to Cart'}
                            </Button>
                          {product.id !== 11 && product.id !== 12 && product.id !== 3 && (
                            <Button variant="outline">
                                Details
                              </Button>
                          )}
                        </div>
                      </div>
                    </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No products found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCatalog;