import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Download, ShoppingCart, Mail, CheckCircle, AlertTriangle, 
  ChevronLeft, ChevronRight, FileText, QrCode, Shield, 
  Microscope, MapPin, HelpCircle, ArrowLeft, FlaskConical, 
  Link as LinkIcon, Layers 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/App';
import { useToast } from '@/components/ui/use-toast';
import LazyImage from '@/components/LazyImage';

const IpamorelinDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariation, setSelectedVariation] = useState('5mg');
  const { addToCart } = useAppContext();
  const { toast } = useToast();

  const product = {
    id: 'ipamorelin-custom',
    name: 'Ipamorelin',
    fullName: 'Ipamorelin Acetate (Synthetic Pentapeptide)',
    description: 'A selective growth hormone secretagogue and ghrelin receptor agonist. Ipamorelin is a pentapeptide (Aib-His-D-2-Nal-D-Phe-Lys-NH2) that displays high potency and selectivity for stimulating GH release without significantly affecting cortisol or prolactin levels.',
    image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/9439ed612fe1909932c3b687eab45e86.jpg',
    purity: '99.0%+',
    batch: 'IPA-2024-005',
    variations: [
      { id: '5mg', name: '5mg Vial', price: 19.99 }
    ],
    specifications: {
      molecularFormula: 'C38H49N9O5',
      molecularWeight: '711.86 g/mol',
      sequence: 'Aib-His-D-2-Nal-D-Phe-Lys-NH2',
      purity: '98% (HPLC)',
      form: 'Lyophilized White Powder',
      storage: '-20°C (Freezer)',
      shelfLife: '24 Months',
      appearance: 'White crystalline powder',
      solubility: 'Soluble in water, 1% acetic acid'
    }
  };

  const currentVariant = product.variations.find(v => v.id === selectedVariation) || product.variations[0];

  const handleAddToCart = () => {
    addToCart({
      id: `ipamorelin-${selectedVariation}`,
      name: `Ipamorelin (${currentVariant.name})`,
      price: currentVariant.price,
      image: product.image,
      purity: product.purity
    }, quantity);

    toast({
      title: "Added to cart",
      description: `${quantity}x Ipamorelin ${currentVariant.name} added to your cart.`,
    });
  };

  const handleDownloadCOA = () => {
    toast({
      title: "COA Download Initiated",
      description: `Downloading COA for Batch ${product.batch}...`,
    });
  };

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Ipamorelin",
    "image": product.image,
    "description": "Research-grade Ipamorelin peptide (98% pure) for laboratory studies. Selective GHSR agonist.",
    "brand": {
      "@type": "Brand",
      "name": "The Peptide Company"
    },
    "sku": `IPA-${selectedVariation}`,
    "offers": {
      "@type": "Offer",
      "url": "https://thepeptidecompany.co.uk/product/ipamorelin",
      "priceCurrency": "GBP",
      "price": currentVariant.price,
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  return (
    <>
      <Helmet>
        <title>Ipamorelin – 98% Pure – Selective Growth Hormone Secretagogue | Research Peptide</title>
        <meta name="description" content="Research-grade Ipamorelin peptide (98% pure) for laboratory studies. HPLC verified. Selective GHSR agonist for GH research applications." />
        <meta name="keywords" content="ipamorelin, growth hormone secretagogue, GHSR agonist, research peptide, synthetic pentapeptide" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Ipamorelin – 98% Pure Research Peptide" />
        <meta property="og:description" content="Selective GHSR agonist for research. High purity, lab tested." />
        <meta property="og:image" content={product.image} />
        <meta property="og:url" content="https://thepeptidecompany.co.uk/product/ipamorelin" />
        <meta property="og:type" content="product" />
        
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center justify-between">
            <Link to="/products" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Catalog
            </Link>
            <div className="flex gap-4 text-sm">
                <Link to="/faq" className="text-gray-500 hover:text-blue-600 flex items-center gap-1">
                   <HelpCircle className="w-3 h-3"/> Product FAQ
                </Link>
                <Link to="/locations" className="text-gray-500 hover:text-blue-600 flex items-center gap-1">
                   <MapPin className="w-3 h-3"/> Check Availability
                </Link>
            </div>
          </div>

          {/* Warning Banner */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg shadow-sm">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-red-800 uppercase tracking-wide">Strictly For Research Purposes Only</h3>
                <p className="text-sm text-red-700 mt-1">
                  This product is not for human consumption, diagnostic, or therapeutic use. It is not approved by the FDA or MHRA. 
                  Purchase is restricted to qualified researchers and institutions.
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Left Column: Image & COA */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4 border border-gray-100 group">
                <div className="relative aspect-square bg-white flex items-center justify-center">
                  <LazyImage 
                    src={product.image} 
                    alt="Ipamorelin Vial"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-1 rounded-lg font-bold shadow-md text-sm z-10">
                    {product.purity} Purity
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Certificate of Analysis
                  </h3>
                  <div className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded flex items-center">
                    <Shield className="w-3 h-3 mr-1" /> Verified
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-gray-500 block">Batch Number</span>
                    <span className="font-mono font-medium">{product.batch}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Method</span>
                    <span className="font-medium">HPLC / Mass Spec</span>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                  onClick={handleDownloadCOA}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF Report
                </Button>
              </div>
            </div>

            {/* Right Column: Product Details */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-lg text-gray-600 mb-6">{product.fullName}</p>

              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-4xl font-bold text-blue-600">£{currentVariant.price.toFixed(2)}</span>
                <span className="ml-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" /> In Stock
                </span>
              </div>

              {/* Variation Selector */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-900 mb-3">Select Quantity/Potency</label>
                <div className="flex gap-4">
                  {product.variations.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariation(variant.id)}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all text-left relative ${
                        selectedVariation === variant.id 
                          ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600' 
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="font-bold text-gray-900">{variant.name}</div>
                      <div className="text-blue-600 font-semibold mt-1">£{variant.price.toFixed(2)}</div>
                      {selectedVariation === variant.id && (
                        <div className="absolute top-2 right-2 text-blue-600">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-8">
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
                     <div key={key}>
                        <span className="text-gray-500 block mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <p className="font-medium text-gray-900">{value}</p>
                     </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Quantity</label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-gray-800 transition-colors flex items-center justify-center text-lg"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 text-center py-3 border border-gray-300 rounded-lg text-gray-900 font-bold text-lg"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-gray-800 transition-colors flex items-center justify-center text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-700 hover:to-indigo-600 text-white py-6 text-lg shadow-lg shadow-blue-200"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Link to="/contact">
                  <Button variant="outline" className="sm:w-auto border-2 border-gray-200 hover:bg-gray-50 py-6 w-full">
                    <Mail className="w-5 h-5 mr-2" />
                    Bulk Inquiry
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Detailed Info Sections */}
          <div className="mt-16 grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              
              {/* Technical Specifications Table */}
              <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Microscope className="w-6 h-6 mr-2 text-blue-600" />
                  Technical Specifications
                </h2>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="border-b border-gray-100 pb-2">
                      <p className="text-sm text-gray-500 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                      <p className="font-semibold text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scientific Background */}
              <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                   <FlaskConical className="w-6 h-6 mr-2 text-blue-600" /> Scientific Background
                </h2>
                <div className="prose max-w-none text-gray-700 space-y-4">
                   <p>
                     Ipamorelin is a synthetic pentapeptide and a selective agonist of the ghrelin/growth hormone secretagogue receptor (GHSR). Unlike other growth hormone secretagogues (GHSs), ipamorelin shows a high degree of specificity for GH release.
                   </p>
                   
                   <h3 className="text-lg font-bold text-gray-900 mt-4">Mechanism of Action</h3>
                   <p>
                     Ipamorelin mimics ghrelin and binds to the GHSR-1a receptor in the pituitary gland. This binding stimulates the release of growth hormone. Unique to ipamorelin is its selectivity; it elicits significant GH release similar to GHRP-6 or GHRP-2 but without the accompanying increase in ACTH/cortisol or prolactin levels, even at higher doses.
                   </p>

                   <h3 className="text-lg font-bold text-gray-900 mt-4">Research Applications</h3>
                   <ul className="list-disc pl-5 space-y-2">
                     <li><strong>Growth Hormone Regulation:</strong> Studying pulsatile GH secretion patterns and their physiological effects.</li>
                     <li><strong>Bone & Muscle Metabolism:</strong> Investigating the anabolic effects of selective GH stimulation on bone density and muscle tissue repair.</li>
                     <li><strong>GHSR Pharmacology:</strong> Used as a probe to understand receptor kinetics and signaling pathways in the absence of off-target hormonal effects.</li>
                     <li><strong>Gastrointestinal Motility:</strong> Researching the effects of ghrelin mimetics on gastric emptying and bowel function.</li>
                   </ul>

                   <div className="mt-8 pt-6 border-t border-gray-100 bg-slate-50 p-4 rounded-lg">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                         <LinkIcon className="w-4 h-4 mr-2" /> Key References
                      </h3>
                      <ul className="space-y-3 text-sm text-gray-600">
                        <li className="pl-2 border-l-2 border-blue-200">
                           Johansen PB, et al. "Ipamorelin, a new growth-hormone-releasing peptide, induces longitudinal bone growth in rats." <em>Growth Horm IGF Res.</em> 1999.
                        </li>
                        <li className="pl-2 border-l-2 border-blue-200">
                           Beck B, et al. "Hypothalamic neuropeptide Y (NPY) in obese Zucker rats: implications in feeding and insulin resistance." <em>Biochem Biophys Res Commun.</em> 2014.
                        </li>
                        <li className="pl-2 border-l-2 border-blue-200">
                           Raun K, et al. "Ipamorelin, the first selective growth hormone secretagogue." <em>Eur J Endocrinol.</em> 1998.
                        </li>
                      </ul>
                   </div>
                </div>
              </div>
            </div>

            {/* Sidebar: Traceability & Shipping */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Batch Traceability</h3>
                  <QrCode className="w-6 h-6 text-blue-400" />
                </div>
                <div className="space-y-4 mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Batch Number</p>
                    <p className="font-mono font-bold text-lg tracking-wider">{product.batch}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-xs text-slate-400 bg-black/20 p-3 rounded-lg">
                  <div className="w-16 h-16 bg-white p-1 rounded flex-shrink-0 flex items-center justify-center">
                      <QrCode className="w-10 h-10 text-slate-900" />
                  </div>
                  <p>Scan to verify authenticity and view full chain of custody documentation.</p>
                </div>
              </div>

               {/* Related Products Section */}
               <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                     <Layers className="w-5 h-5 mr-2 text-blue-600" />
                     Related Compounds
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                     <Link to="/product/4" className="block p-3 border border-gray-100 rounded-lg hover:border-blue-300 transition-all hover:shadow-sm">
                        <span className="font-bold text-gray-800 text-sm block">CJC-1295</span>
                        <span className="text-xs text-gray-500">Often researched in combination</span>
                     </Link>
                     <Link to="/product/5" className="block p-3 border border-gray-100 rounded-lg hover:border-blue-300 transition-all hover:shadow-sm">
                        <span className="font-bold text-gray-800 text-sm block">Sermorelin</span>
                        <span className="text-xs text-gray-500">GHRH Analog</span>
                     </Link>
                  </div>
               </div>

              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                 <h3 className="font-bold text-gray-900 mb-4">Shipping & Handling</h3>
                 <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start">
                       <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                       Temperature-controlled packaging
                    </li>
                    <li className="flex items-start">
                       <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                       Same-day dispatch (Order by 2PM)
                    </li>
                 </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default IpamorelinDetail;