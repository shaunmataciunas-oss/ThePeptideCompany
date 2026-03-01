import React, { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, MapPin, Search, Filter, ChevronRight, ArrowRight, X, ArrowLeft, SortAsc, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ukLocations } from '@/data/ukLocations';
import LazyImage from '@/components/LazyImage';

// Helper to categorize regions into countries
const getCountryFromRegion = (region) => {
  if (region === 'Scotland') return 'Scotland';
  if (region === 'Wales') return 'Wales';
  if (region === 'Northern Ireland') return 'Northern Ireland';
  // All other regions are in England for this dataset
  return 'England';
};

// Haversine formula to calculate distance in miles
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 3959; // Radius of Earth in miles
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const LocationsHub = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('name'); // 'name', 'region', 'distance'
  const [userLocation, setUserLocation] = useState(null);
  const [visibleCount, setVisibleCount] = useState(48);

  // Get User Location for Distance Sorting
  useEffect(() => {
    if (sortBy === 'distance' && !userLocation) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
          },
          (error) => {
            console.error("Error obtaining location", error);
            // Fallback to name sort if permission denied
            setSortBy('name');
          }
        );
      }
    }
  }, [sortBy, userLocation]);

  // Reset visible count when filters change
  useEffect(() => {
    setVisibleCount(48);
  }, [searchQuery, activeTab, sortBy]);

  // Filter and Sort Logic
  const filteredLocations = useMemo(() => {
    let result = ukLocations.filter(loc => {
      // Search Filter
      const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           loc.county.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Country Filter
      const country = getCountryFromRegion(loc.region);
      const matchesTab = activeTab === 'All' || country === activeTab;
      
      return matchesSearch && matchesTab;
    });

    // Append distance if user location is known
    if (userLocation) {
      result = result.map(loc => ({
        ...loc,
        distance: calculateDistance(userLocation.lat, userLocation.lng, loc.lat, loc.lng)
      }));
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'region') return a.region.localeCompare(b.region) || a.name.localeCompare(b.name);
      if (sortBy === 'distance' && userLocation) return (a.distance || 0) - (b.distance || 0);
      return 0;
    });

    return result;
  }, [searchQuery, activeTab, sortBy, userLocation]);

  const displayedLocations = filteredLocations.slice(0, visibleCount);
  const hasMore = visibleCount < filteredLocations.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 48);
  };

  const tabs = ['All', 'England', 'Scotland', 'Wales', 'Northern Ireland'];

  return (
    <>
      <Helmet>
        <title>Browse UK Locations | ThePeptideCompany.co.uk</title>
        <meta name="description" content="Find research peptides available in your area. Browse our comprehensive directory of 500+ UK locations served with high-purity, pharmaceutical-grade peptides." />
        <link rel="canonical" href="https://thepeptidecompany.co.uk/locations" />
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content="Our Locations - The Peptide Company" />
        <meta property="og:description" content="Nationwide coverage for research peptide delivery." />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/locations" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-slate-50">
        
        {/* Navigation Breadcrumb */}
        <div className="bg-slate-900 py-3 px-4 border-b border-white/10 relative z-30">
           <div className="max-w-7xl mx-auto flex items-center text-sm text-gray-300">
               <Link to="/" className="hover:text-white flex items-center gap-1">
                   Home
               </Link>
               <ChevronRight className="w-4 h-4 mx-2 text-gray-500" />
               <span className="text-white font-medium">Locations</span>
           </div>
        </div>
        
        {/* Hero Header Section */}
        <div className="bg-gradient-to-b from-slate-900 to-blue-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
              <LazyImage 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80" 
                alt="Background Map" 
                className="w-full h-full object-cover"
              />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-md rounded-2xl mb-6 border border-white/20 shadow-xl">
                <Map className="w-8 h-8 text-teal-400" />
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                National Coverage, <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Local Delivery</span>
              </h1>
              
              <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
                We deliver high-purity research peptides to every corner of the United Kingdom. 
                Find your local service area below.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                <div className="relative flex items-center bg-white rounded-lg p-2 shadow-2xl">
                  <Search className="w-6 h-6 text-gray-400 ml-3" />
                  <input
                    type="text"
                    placeholder="Search for your town, city, or postcode area..."
                    className="w-full px-4 py-3 text-lg text-gray-900 placeholder-gray-500 bg-transparent border-none focus:ring-0 focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="p-2 hover:bg-gray-100 rounded-full mr-2"
                    >
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Filters and Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 -mt-8 relative z-20">
          
          {/* Controls Bar */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8">
            <div className="flex flex-col lg:flex-row md:items-center justify-between gap-6">
              
              {/* Region Tabs */}
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                      activeTab === tab
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Sorting & Stats */}
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                 <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 p-1">
                    <span className="text-xs font-semibold text-gray-500 px-3 uppercase tracking-wider">Sort By:</span>
                    <button 
                      onClick={() => setSortBy('name')}
                      className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${sortBy === 'name' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      A-Z
                    </button>
                    <button 
                      onClick={() => setSortBy('region')}
                      className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${sortBy === 'region' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Region
                    </button>
                    <button 
                      onClick={() => setSortBy('distance')}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm font-medium transition-colors ${sortBy === 'distance' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      <Navigation className="w-3 h-3" /> Near Me
                    </button>
                 </div>

                 <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 whitespace-nowrap">
                   <Filter className="w-4 h-4" />
                   <span>
                     <span className="font-bold text-gray-900">{filteredLocations.length}</span> locations
                   </span>
                 </div>
              </div>
            </div>
          </div>

          {/* Locations Grid */}
          {filteredLocations.length > 0 ? (
            <>
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {displayedLocations.map((location) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      key={location.slug}
                    >
                      <Link to={`/location/${location.slug}`} className="block group h-full">
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
                          
                          {/* Hover Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                              <MapPin className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded border border-gray-100">
                              {location.region}
                            </span>
                          </div>
                          
                          <div className="mt-auto relative z-10">
                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                              {location.name}
                            </h3>
                            <p className="text-sm text-gray-500 mb-3">{location.county}</p>
                            
                            {location.distance && (
                              <div className="flex items-center gap-1 text-xs text-teal-600 font-medium mb-3">
                                <Navigation className="w-3 h-3" />
                                {location.distance.toFixed(1)} miles away
                              </div>
                            )}

                            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                               <span className="text-xs font-medium text-gray-500">View Details</span>
                               <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                 <ArrowRight className="w-3 h-3 text-blue-600 group-hover:text-white" />
                               </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Load More Button */}
              {hasMore && (
                <div className="mt-12 text-center">
                  <Button 
                    onClick={handleLoadMore}
                    variant="outline"
                    size="lg"
                    className="min-w-[200px] bg-white hover:bg-gray-50 shadow-sm"
                  >
                    Load More Locations ({filteredLocations.length - visibleCount} remaining)
                  </Button>
                </div>
              )}
            </>
          ) : (
            /* Empty State */
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No locations found</h3>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                We couldn't find any locations matching "{searchQuery}" {activeTab !== 'All' ? `in ${activeTab}` : ''}.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('All');
                  setSortBy('name');
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </motion.div>
          )}

          {/* Bottom CTA */}
          <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-white text-center relative overflow-hidden shadow-xl">
             <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                 <LazyImage 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" 
                    alt="Background Tech" 
                    className="w-full h-full"
                  />
             </div>
             <div className="relative z-10">
               <h2 className="text-2xl md:text-3xl font-bold mb-4">Don't see your specific town?</h2>
               <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
                 Our delivery network covers 100% of UK postcodes. Even if your town isn't listed above, we deliver to you with the same next-day speed.
               </p>
               <Link to="/products">
                 <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold border-none">
                   Start Shopping Now <ArrowRight className="ml-2 w-4 h-4" />
                 </Button>
               </Link>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LocationsHub;