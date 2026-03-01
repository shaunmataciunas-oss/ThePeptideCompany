import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ChevronRight } from 'lucide-react';
import { ukLocations } from '@/data/ukLocations';
import { Button } from '@/components/ui/button';

const LocationSearch = ({ className = "" }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length > 0) {
      const filtered = ukLocations.filter(loc => 
        loc.name.toLowerCase().includes(query.toLowerCase()) ||
        loc.county.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8); // Limit to 8 results
      setResults(filtered);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  const handleSelect = (slug) => {
    navigate(`/location/${slug}`);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div ref={wrapperRef} className={`relative max-w-lg w-full ${className}`}>
      <div className="relative">
        <input
          type="text"
          placeholder="Find your location (e.g., London, Manchester)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length > 0 && setIsOpen(true)}
          className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-blue-100 shadow-md focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none text-lg text-gray-800"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
           <Button 
            size="sm" 
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg h-8"
            onClick={() => results.length > 0 ? handleSelect(results[0].slug) : null}
           >
             Search
           </Button>
        </div>
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute z-50 left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {results.map((loc) => (
              <li key={loc.slug}>
                <button
                  onClick={() => handleSelect(loc.slug)}
                  className="w-full text-left px-6 py-4 hover:bg-blue-50 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-teal-500 mr-3 group-hover:scale-110 transition-transform" />
                    <div>
                      <span className="font-semibold text-gray-900 block">{loc.name}</span>
                      <span className="text-sm text-gray-500">{loc.region}, {loc.county}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {isOpen && results.length === 0 && query.trim().length > 0 && (
         <div className="absolute z-50 left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 p-4 text-center text-gray-500">
           No locations found matching "{query}". <br/>
           <span className="text-sm">We deliver UK-wide! Try searching for your county.</span>
         </div>
      )}
    </div>
  );
};

export default LocationSearch;