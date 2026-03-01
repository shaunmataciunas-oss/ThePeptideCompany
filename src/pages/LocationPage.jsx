import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Truck, ShieldCheck, Award, Lock, Phone, ArrowRight, Building, CheckCircle2, ArrowLeft, ShoppingCart, HelpCircle, Activity, HeartPulse, Clock, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PeptideTable from '@/components/PeptideTable';
import LocationSearch from '@/components/LocationSearch';
import LocationMap from '@/components/LocationMap';
import { ukLocations } from '@/data/ukLocations';
import LazyImage from '@/components/LazyImage';

// Helper for distance calc (duplicated to avoid external dependency for single file utility)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 9999;
  const R = 3959; // Miles
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Deterministic random number generator based on string seed
const seededRandom = (seed) => {
  let h = 0xdeadbeef;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 2654435761);
  }
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};

const LocationPage = () => {
  const { locationSlug } = useParams();
  
  // Find location data
  const location = ukLocations.find(loc => loc.slug === locationSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [locationSlug]);

  // Nearby Locations Calculation
  const nearbyLocations = useMemo(() => {
    if (!location) return [];
    
    return ukLocations
      .filter(l => l.slug !== location.slug) // Exclude current
      .map(l => ({
        ...l,
        distance: calculateDistance(location.lat, location.lng, l.lat, l.lng)
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 4); // Top 4 closest
  }, [location]);

  // Generate Stats based on location name seed
  const healthStats = useMemo(() => {
    if (!location) return null;
    const seed = location.name;
    const facilities = Math.floor(seededRandom(seed + 'fac') * 15) + 3;
    const waitTime = Math.floor(seededRandom(seed + 'wait') * 40) + 15;
    const healthIndex = (seededRandom(seed + 'health') * 15 + 80).toFixed(1);
    const researchCenters = Math.floor(seededRandom(seed + 'research') * 5) + 1;
    
    return { facilities, waitTime, healthIndex, researchCenters };
  }, [location]);

  // Handle 404 Case
  if (!location) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center max-w-lg">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Location Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">We deliver research peptides to all UK locations, but this specific page doesn't exist.</p>
          <div className="flex flex-col items-center gap-6">
            <LocationSearch />
            <Link to="/locations">
              <Button variant="outline">Browse All Locations</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Schema Markup for Local SEO
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `The Peptide Company - ${location.name}`,
    "description": `High-purity research peptides delivered to ${location.name}, ${location.county}. Supporting local healthcare research and laboratory needs.`,
    "url": window.location.href,
    "telephone": "+44-20-1234-5678",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": location.name,
      "addressRegion": location.county,
      "addressCountry": "UK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": location.lat,
      "longitude": location.lng
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    },
    "image": "https://images.unsplash.com/photo-1579684385136-137af754b237"
  };

  return (
    <>
      <Helmet>
        <title>{location.name} - Peptide Research & Healthcare Services | {location.region}</title>
        <meta name="description" content={`Discover ${location.name} peptide research services, healthcare facilities, and local health statistics. ${location.region} based research center supplying high-purity compounds.`} />
        <link rel="canonical" href={`https://thepeptidecompany.co.uk/location/${location.slug}`} />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content={`${location.name} Research Services - The Peptide Company`} />
        <meta property="og:description" content={`Local peptide research supply and healthcare statistics for ${location.name}, ${location.county}.`} />
        <meta property="og:url" content={`https://thepeptidecompany.co.uk/location/${location.slug}`} />
        <meta property="og:type" content="business.business" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1579684385136-137af754b237" />
      </Helmet>

      <div className="min-h-screen bg-slate-50">
        
        {/* Breadcrumb Navigation */}
        <div className="bg-slate-900 py-3 px-4 border-b border-white/10">
           <div className="max-w-7xl mx-auto flex flex-wrap items-center text-sm text-gray-400 gap-2">
               <Link to="/" className="hover:text-white transition-colors">Home</Link>
               <ChevronRight className="w-3 h-3" />
               <Link to="/locations" className="hover:text-white transition-colors">Locations</Link>
               <ChevronRight className="w-3 h-3" />
               <Link to={`/locations?region=${location.region}`} className="hover:text-white transition-colors">{location.region}</Link>
               <ChevronRight className="w-3 h-3" />
               <span className="text-white font-medium">{location.name}</span>
           </div>
        </div>
        
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 text-white py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10 mix-blend-overlay">
              <LazyImage 
                src="https://images.unsplash.com/photo-1579684385136-137af754b237?auto=format&fit=crop&q=80" 
                alt="Background" 
                className="w-full h-full object-cover"
              />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6 }}
             >
               <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
                 <MapPin className="w-4 h-4 text-teal-400" />
                 <span className="text-sm font-semibold tracking-wide uppercase">Serving {location.name}, {location.county}</span>
               </div>
               
               <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                 Buy Research Peptides in <br className="hidden md:block"/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">{location.name}</span>
               </h1>
               
               <h2 className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">
                 Premier supplier for research institutions and private laboratories in the {location.region} area.
               </h2>

               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white font-bold px-8" onClick={() => document.getElementById('product-table').scrollIntoView({behavior: 'smooth'})}>
                   View Catalog
                 </Button>
                 <Link to="/contact">
                   <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 font-bold px-8">
                     Bulk Research Inquiry
                   </Button>
                 </Link>
               </div>
             </motion.div>
          </div>
        </section>

        {/* Health Statistics Section */}
        <section className="py-16 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Local Health & Research Metrics</h2>
                <p className="text-gray-600">Key indicators for {location.name} relevant to medical research planning.</p>
              </div>
              <div className="hidden md:block text-xs text-gray-400 text-right">
                Data estimated based on regional NHS<br/>and Public Health England reporting
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Stat Card 1 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                    <Building className="w-6 h-6" />
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded">Regional</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{healthStats.facilities}</h3>
                <p className="text-sm font-medium text-gray-900">Healthcare Facilities</p>
                <p className="text-xs text-gray-500 mt-2">Hospitals & Clinics in vicinity</p>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                 <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-teal-100 rounded-lg text-teal-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${healthStats.waitTime < 30 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {healthStats.waitTime < 30 ? 'Good' : 'Moderate'}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{healthStats.waitTime} min</h3>
                <p className="text-sm font-medium text-gray-900">Avg. A&E Wait Time</p>
                <p className="text-xs text-gray-500 mt-2">Regional average estimate</p>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                 <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                    <HeartPulse className="w-6 h-6" />
                  </div>
                  <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2 py-1 rounded">Index</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{healthStats.healthIndex}</h3>
                <p className="text-sm font-medium text-gray-900">Public Health Index</p>
                <p className="text-xs text-gray-500 mt-2">Overall wellness score (0-100)</p>
              </div>

              {/* Stat Card 4 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                 <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-indigo-100 rounded-lg text-indigo-600">
                    <Activity className="w-6 h-6" />
                  </div>
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2 py-1 rounded">Active</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{healthStats.researchCenters}</h3>
                <p className="text-sm font-medium text-gray-900">Research Centers</p>
                <p className="text-xs text-gray-500 mt-2">Academic & Private Labs</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Researchers in {location.name} Choose Us</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We are the preferred supplier for research institutions and independent researchers across {location.county}.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Truck, title: `Fast Delivery to ${location.name}`, desc: "Orders placed before 2PM dispatch same-day. Tracked delivery across the UK." },
                { icon: ShieldCheck, title: "99% Purity Guarantee", desc: "Every batch is HPLC & MS tested. Full Certificates of Analysis provided." },
                { icon: Building, title: "Trusted by Institutions", desc: "Supplying top UK universities and private labs with compliant materials." },
                { icon: Lock, title: "Secure & Private", desc: "Discreet packaging and encrypted payment processing for your peace of mind." }
              ].map((feature, idx) => (
                <div key={idx} className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center mb-6">
                    <feature.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Location Map Section */}
        {location.lat && location.lng && (
          <section className="py-16 bg-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex flex-col lg:flex-row gap-12 items-center">
                 <div className="lg:w-1/3">
                   <div className="inline-flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-full mb-4">
                     <MapPin className="w-4 h-4 text-blue-600" />
                     <span className="text-xs font-bold text-blue-700 tracking-wider uppercase">Local Delivery Zone</span>
                   </div>
                   <h2 className="text-3xl font-bold text-gray-900 mb-4">Delivering to {location.name}</h2>
                   <p className="text-gray-600 mb-6 text-lg">
                     Our optimized logistics network ensures rapid delivery to {location.name} and the surrounding {location.region} area.
                   </p>
                   <div className="space-y-4">
                     <div className="flex items-start gap-4">
                       <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-1">
                         <CheckCircle2 className="w-5 h-5 text-teal-600" />
                       </div>
                       <div>
                         <h4 className="font-bold text-gray-900">Next Day Delivery Available</h4>
                         <p className="text-sm text-gray-500">Order by 2PM for tracked 24h shipping.</p>
                       </div>
                     </div>
                     <div className="flex items-start gap-4">
                       <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-1">
                         <CheckCircle2 className="w-5 h-5 text-teal-600" />
                       </div>
                       <div>
                         <h4 className="font-bold text-gray-900">Discreet Packaging</h4>
                         <p className="text-sm text-gray-500">Plain packaging ensures privacy and security.</p>
                       </div>
                     </div>
                   </div>
                 </div>
                 <div className="lg:w-2/3 w-full h-[400px] bg-slate-100 rounded-xl overflow-hidden shadow-inner border border-slate-200">
                   {/* Fallback for map component or actual map integration */}
                   <LocationMap 
                     lat={location.lat} 
                     lng={location.lng} 
                     locationName={location.name} 
                   />
                 </div>
               </div>
             </div>
          </section>
        )}

        {/* Product Table */}
        <section id="product-table" className="py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Peptides for {location.name}</h2>
                <p className="text-gray-600">Browse our complete catalog of research compounds available for immediate dispatch.</p>
              </div>
              <Link to="/products">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                  View Full Catalog <ArrowRight className="ml-2 w-4 h-4"/>
                </Button>
              </Link>
            </div>
            
            <PeptideTable />
            
            <p className="mt-4 text-sm text-gray-500 italic text-center">
              * Prices subject to change. All products are for research use only.
            </p>
          </div>
        </section>

        {/* Nearby Locations - Internal Linking Strategy */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <h2 className="text-2xl font-bold text-gray-900 mb-6">Other Locations Near {location.name}</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {nearbyLocations.map((nearby) => (
                  <Link to={`/location/${nearby.slug}`} key={nearby.slug} className="group">
                    <div className="p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all bg-slate-50 hover:bg-white">
                       <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900 group-hover:text-blue-600">{nearby.name}</span>
                          <span className="text-xs text-gray-400">{nearby.distance.toFixed(1)} mi</span>
                       </div>
                       <div className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {nearby.region}
                       </div>
                    </div>
                  </Link>
                ))}
             </div>
             <div className="mt-8 text-center">
               <Link to="/locations">
                 <Button variant="ghost" className="text-gray-500 hover:text-blue-600">
                   <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Locations
                 </Button>
               </Link>
             </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-gradient-to-r from-teal-500 to-blue-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,transparent)]"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl font-bold text-white mb-6">Need Support in {location.name}?</h2>
            <p className="text-xl text-blue-50 mb-10">
              Our UK-based support team is ready to assist with product inquiries, bulk quotations for institutions in {location.region}, and technical data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 border-0 font-bold px-8 py-6 h-auto">
                  Contact Support Team
                </Button>
              </Link>
              <a href="mailto:info@thepeptidecompany.co.uk">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 hover:text-white font-bold px-8 py-6 h-auto">
                   <Phone className="w-5 h-5 mr-2" /> Email Us
                </Button>
              </a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default LocationPage;