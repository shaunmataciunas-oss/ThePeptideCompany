import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, ShoppingCart, Mail, CheckCircle, AlertTriangle, ChevronLeft, ChevronRight, FileText, QrCode, Shield, Microscope, MapPin, HelpCircle, ArrowLeft, FlaskConical, Link as LinkIcon, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/App';
import { useToast } from '@/components/ui/use-toast';
import LazyImage from '@/components/LazyImage';

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariation, setSelectedVariation] = useState(null);
  const { addToCart } = useAppContext();
  const { toast } = useToast();
  
  const parsedId = parseInt(id);
  const isBPC157 = parsedId === 11;
  const isWolverineStack = parsedId === 12;

  // Data for "Wolverine Stack" (TB-500 + BPC-157)
  const wolverineStackData = {
    id: 12,
    name: 'TB-500 + BPC-157 Stack',
    fullName: 'The "Wolverine" Protocol Blend',
    purity: '99.0%+',
    batch: 'MIX-2024-001',
    format: 'Lyophilized Powder Blend',
    price: 31.99,
    application: 'Advanced Research',
    description: 'A premium, synergistic research blend combining Thymosin Beta-4 (TB-500) and Body Protection Compound-157 (BPC-157). This combination, colloquially known as the "Wolverine Stack", is the subject of extensive research regarding accelerated tissue repair, angiogenesis, and recovery modulation.',
    variations: [
      { 
        id: 'v1', 
        name: '5mg/5mg Blend (10mg Total)', 
        price: 31.99, 
        image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/bd16d51490d311de94ea2ce944c363b6.jpg'
      }
    ],
    specifications: {
      composition: 'BPC-157 (Pentadecapeptide) + TB-500 (Thymosin Beta-4)',
      molecularWeight: 'Combined: 1419.53 g/mol (BPC) + 4963.49 g/mol (TB4)',
      purity: '99.0%+ (HPLC Analyzed)',
      form: 'Co-lyophilized Powder Cake',
      solubility: 'Soluble in bacteriostatic water or sterile saline',
      storage: 'Store at -20°C. Protect from light.',
      shelfLife: '24 months (lyophilized), 30 days (reconstituted at 4°C)',
      appearance: 'White to off-white lyophilized powder',
    },
    traceability: {
      manufactured: '2024-02-10',
      expiry: '2026-02-10',
      labName: 'Advanced Peptide Analytics'
    },
    inStock: true
  };
  
  // Data for BPC-157
  const bpc157Data = {
    id: 11,
    name: 'BPC-157',
    fullName: 'Body Protection Compound-157',
    purity: '99.0%+',
    batch: 'BPC-VAR-2026-01',
    format: 'Lyophilized Powder',
    application: 'Research',
    description: 'BPC-157 (Body Protection Compound-157) is a synthetic pentadecapeptide composed of 15 amino acids. Derived from a protective protein found in the human stomach, it has been the subject of extensive research regarding tissue repair, inflammatory modulation, and cytoprotection.',
    variations: [
      { 
        id: 'v1', 
        name: '10mg', 
        price: 19.99, 
        image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/38c8cefa66556d5d486648be6b94961d.jpg'
      },
      { 
        id: 'v2', 
        name: '15mg', 
        price: 24.99, 
        image: 'https://horizons-cdn.hostinger.com/72a7724c-64f1-4eef-b29a-2d0de31f085a/2a706473816e99cec543f339a0ef7f42.jpg'
      }
    ],
    specifications: {
      molecularFormula: 'C62H98N16O22',
      molecularWeight: '1419.53 g/mol',
      sequence: 'Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val',
      purity: '99.0%+',
      form: 'Lyophilized Powder',
      storage: 'Store at 2-8°C (refrigerated) or -20°C (frozen) for long term',
      shelfLife: '24 months from manufacturing date when stored properly',
      appearance: 'White to off-white lyophilized powder',
      solubility: 'Soluble in sterile water or bacteriostatic water'
    },
    traceability: {
      manufactured: '2024-01-15',
      expiry: '2026-01-15',
      labName: 'Advanced Peptide Analytics'
    },
    inStock: true
  };

  const defaultProduct = {
    id: parsedId,
    name: 'BPC-157',
    fullName: 'Body Protection Compound-157',
    purity: '99.2%',
    batch: 'BPC-2024-001',
    price: 89.99,
    format: 'Powder',
    application: 'Research',
    description: 'BPC-157 is a pentadecapeptide composed of 15 amino acids. It is a partial sequence of body protection compound that is derived from human gastric juice.',
    images: [
      'https://images.unsplash.com/photo-1551929563-fa947bdd52d7',
      'https://images.unsplash.com/photo-1701848055770-effbdb148e15',
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69'
    ],
    specifications: {
      molecularWeight: '1419.53 g/mol',
      sequence: 'Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val',
      purity: '99.2%',
      batch: 'BPC-2024-001',
      manufactured: '2024-01-15',
      expiry: '2026-01-15',
      storage: '-20°C, protected from light',
      solubility: 'Soluble in water'
    },
    inStock: true
  };

  // Determine which product data to use
  let product = defaultProduct;
  if (isBPC157) product = bpc157Data;
  if (isWolverineStack) product = wolverineStackData;

  // Determine initial images
  const getInitialImages = () => {
    if (isWolverineStack) return product.variations.map(v => v.image);
    if (isBPC157) return product.variations.map(v => v.image);
    return product.images;
  };

  const [displayImages, setDisplayImages] = useState(getInitialImages());

  // Update display image and price when variation changes
  useEffect(() => {
    if ((isBPC157 || isWolverineStack) && selectedVariation) {
      const variation = product.variations.find(v => v.id === selectedVariation);
      if (variation) {
        const index = product.variations.findIndex(v => v.id === selectedVariation);
        if (index !== -1) setCurrentImageIndex(index);
      }
    }
  }, [selectedVariation, isBPC157, isWolverineStack, product.variations]);

  // Auto-select variation if there is only one
  useEffect(() => {
    if ((isBPC157 || isWolverineStack) && product.variations && product.variations.length === 1 && !selectedVariation) {
      setSelectedVariation(product.variations[0].id);
    }
  }, [isBPC157, isWolverineStack, product.variations, selectedVariation]);


  const currentPrice = (isBPC157 || isWolverineStack) && selectedVariation 
    ? product.variations.find(v => v.id === selectedVariation).price 
    : ((isBPC157 || isWolverineStack) ? product.variations[0].price : product.price);

  const handleAddToCart = () => {
    if ((isBPC157 || isWolverineStack) && !selectedVariation) {
      toast({
        title: "Selection Required",
        description: "Please select a variation before adding to cart.",
        variant: "destructive"
      });
      return;
    }

    const itemToAdd = (isBPC157 || isWolverineStack)
      ? { 
          ...product, 
          id: `${product.id}-${selectedVariation}`, 
          name: `${product.name} (${product.variations.find(v => v.id === selectedVariation).name})`,
          price: currentPrice,
          selectedVariation: selectedVariation
        }
      : product;

    addToCart(itemToAdd, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${itemToAdd.name} added to your cart.`,
    });
  };

  const handleDownloadCOA = () => {
    toast({
      title: "COA Download Initiated",
      description: `Downloading COA for Batch ${product.batch}...`,
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  const currentImageUrl = displayImages[currentImageIndex];

  // Schema Markup
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": currentImageUrl,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "The Peptide Company"
    },
    "sku": `${product.id}-${selectedVariation || 'default'}`,
    "offers": {
      "@type": "Offer",
      "url": window.location.href,
      "priceCurrency": "GBP",
      "price": currentPrice,
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  return (
    <>
      <Helmet>
        <title>{product.name} - Research Grade | The Peptide Company</title>
        <meta name="description" content={`${product.fullName}. High purity research blend. ${product.description}`} />
        <link rel="canonical" href={`https://thepeptidecompany.co.uk/product/${product.id}`} />
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
        
        {/* OpenGraph Tags */}
        <meta property="og:title" content={`${product.name} - Research Grade`} />
        <meta property="og:description" content={`Research grade ${product.name}. Purity: ${product.purity}. ${product.description}`} />
        <meta property="og:image" content={currentImageUrl} />
        <meta property="og:url" content={`https://thepeptidecompany.co.uk/product/${product.id}`} />
        <meta property="og:type" content="product" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb / Back Navigation */}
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

          {/* Regulatory Disclaimer Banner */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg shadow-sm">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-red-800 uppercase tracking-wide">Strictly For Research Purposes Only</h3>
                <p className="text-sm text-red-700 mt-1">
                  This product is not for human consumption, diagnostic, or therapeutic use. It is not approved by the FDA or MHRA. 
                  Purchase is restricted to qualified researchers and institutions. Misuse may result in account termination and legal action.
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Carousel */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4 border border-gray-100 group">
                <div className="relative aspect-square bg-white flex items-center justify-center">
                  <LazyImage 
                    src={currentImageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {displayImages.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all border border-gray-200 z-10"
                      >
                        <ChevronLeft className="w-6 h-6 text-gray-800" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all border border-gray-200 z-10"
                      >
                        <ChevronRight className="w-6 h-6 text-gray-800" />
                      </button>
                    </>
                  )}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-lg font-bold shadow-md text-sm z-10">
                    {product.purity} Purity
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {displayImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all bg-white ${
                      index === currentImageIndex ? 'border-blue-600 ring-2 ring-blue-100' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <LazyImage src={image} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* COA Section */}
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
                    <span className="text-gray-500 block">Test Date</span>
                    <span className="font-medium">{product.specifications?.manufactured || '2024-01-15'}</span>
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
                
                <p className="text-xs text-gray-400 mt-3 text-center">
                  Digitally signed by {isBPC157 || isWolverineStack ? product.traceability.labName : 'Quality Control Lab'}
                </p>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
                  <p className="text-lg text-gray-600 mb-4">{product.fullName}</p>
                </div>
                {(isBPC157 || isWolverineStack) && (
                   <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
                     {isWolverineStack ? 'Best Seller' : 'Top Seller'}
                   </span>
                )}
              </div>

              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-4xl font-bold text-blue-600">£{currentPrice.toFixed(2)}</span>
                {(isBPC157 || isWolverineStack) && !selectedVariation && <span className="text-gray-500 text-lg">from</span>}
                <span className="ml-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" /> In Stock
                </span>
              </div>

              {/* Variation Selector */}
              {(isBPC157 || isWolverineStack) && (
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
              )}

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-8">
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div>
                    <span className="text-gray-500 block mb-1">Purity</span>
                    <p className="font-medium text-gray-900">{product.purity}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 block mb-1">Form</span>
                    <p className="font-medium text-gray-900">{product.specifications?.form || product.format}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 block mb-1">Grade</span>
                    <p className="font-medium text-gray-900">Research Grade</p>
                  </div>
                  <div>
                    <span className="text-gray-500 block mb-1">Storage</span>
                    <p className="font-medium text-gray-900">-20°C</p>
                  </div>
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
                  className="flex-1 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white py-6 text-lg shadow-lg shadow-blue-200"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    className="sm:w-auto border-2 border-gray-200 hover:bg-gray-50 py-6 w-full"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Bulk Inquiry
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Detailed Sections */}
          <div className="mt-16 grid lg:grid-cols-3 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Product Specifications */}
              <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Microscope className="w-6 h-6 mr-2 text-blue-600" />
                  Technical Specifications
                </h2>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                  {Object.entries(product.specifications || {}).map(([key, value]) => (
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
                  {isWolverineStack ? (
                    <>
                       <p>
                         The <strong>TB-500 + BPC-157 Stack</strong>, often referred to in research circles as the "Wolverine Protocol", combines two of the most potent regenerative peptides currently under investigation: Thymosin Beta-4 (TB-500) and Body Protection Compound-157 (BPC-157).
                       </p>
                       <p>
                         <strong>Mechanism of Action:</strong> This blend is hypothesized to work synergistically. BPC-157 is known for its potential to upregulate growth hormone receptors and promote angiogenesis (new blood vessel formation) via the nitric oxide pathway. TB-500, a synthetic version of the naturally occurring protein Thymosin Beta-4, plays a vital role in cytoskeletal structure and cell motility (actin sequestration), which is essential for wound healing and tissue repair.
                       </p>
                       <p>
                         <strong>Research Applications:</strong>
                         <ul className="list-disc pl-5 mt-2 space-y-1">
                           <li>Accelerated soft tissue repair (tendons, ligaments, muscle).</li>
                           <li>Reduction of systemic inflammation.</li>
                           <li>Angiogenesis and improved blood flow to injured areas.</li>
                           <li>Cytoprotection of the gastrointestinal tract and vital organs.</li>
                         </ul>
                       </p>
                       <div className="mt-6 pt-6 border-t border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                           <LinkIcon className="w-4 h-4 mr-2" /> Key References
                        </h3>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                          <li>Sikiric P, et al. "BPC 157 and blood vessels." Curr Pharm Des. 2011.</li>
                          <li>Philp D, et al. "Thymosin beta 4 and wound healing." Ann N Y Acad Sci. 2010.</li>
                          <li>Trebotic B, et al. "Abdominal aorta anastomosis healing in rats and BPC 157." J Pharmacol Sci. 2013.</li>
                        </ul>
                      </div>
                    </>
                  ) : isBPC157 ? (
                    <>
                      <p>
                        BPC-157 (Body Protection Compound-157) is a pentadecapeptide composed of 15 amino acids. It is a partial sequence of body protection compound (BPC) that was discovered in and isolated from human gastric juice. BPC-157 has attracted significant attention in the scientific community due to its apparent cytoprotective properties and ability to modulate inflammatory processes.
                      </p>
                      <p>
                        <strong>Mechanism of Action:</strong> Research suggests BPC-157 may influence the upregulation of growth hormone receptors and modulate the nitric oxide system. It has been observed to promote angiogenesis (the formation of new blood vessels), which is a critical component of tissue repair and regeneration.
                      </p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Key References</h3>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                          <li>Sikiric P, et al. "Stable gastric pentadecapeptide BPC 157 in trials for inflammatory bowel disease." Curr Pharm Des. 2013.</li>
                          <li>Gwyer D, et al. "BPC 157 as Potential Treatment for tendon injury." J Orthop Surg Res. 2019.</li>
                        </ul>
                      </div>
                    </>
                  ) : (
                    <>
                      <p>{product.description}</p>
                      <p className="mt-4 text-sm text-gray-500 italic">
                        Detailed scientific monograph available upon request for verified researchers.
                      </p>
                    </>
                  )}
                </div>
              </div>

               {/* Related Products Section */}
               <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                     <Layers className="w-5 h-5 mr-2 text-blue-600" />
                     Related Research Compounds
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                     <Link to="/product/2" className="block p-3 border border-gray-100 rounded-lg hover:border-blue-300 transition-all">
                        <span className="font-bold text-gray-800 text-sm block">TB-500</span>
                        <span className="text-xs text-gray-500">Individual Peptide</span>
                     </Link>
                     <Link to="/product/11" className="block p-3 border border-gray-100 rounded-lg hover:border-blue-300 transition-all">
                        <span className="font-bold text-gray-800 text-sm block">BPC-157</span>
                        <span className="text-xs text-gray-500">Individual Peptide</span>
                     </Link>
                  </div>
               </div>

            </div>

            {/* Sidebar Column */}
            <div className="space-y-8">
              
              {/* Traceability */}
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
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs text-slate-400 mb-1">Mfd. Date</p>
                      <p className="font-semibold">{product.specifications?.manufactured || '2024-01-15'}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs text-slate-400 mb-1">Exp. Date</p>
                      <p className="font-semibold">{product.specifications?.expiry || '2026-01-15'}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs text-slate-400 bg-black/20 p-3 rounded-lg">
                  <div className="w-16 h-16 bg-white p-1 rounded flex-shrink-0">
                     {/* Placeholder QR Code */}
                     <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                        <QrCode className="w-8 h-8 text-white" />
                     </div>
                  </div>
                  <p>Scan to verify authenticity and view full chain of custody documentation on our secure portal.</p>
                </div>
              </div>

              {/* Shipping Info */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                 <h3 className="font-bold text-gray-900 mb-4">Shipping & Handling</h3>
                 <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start">
                       <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                       Shipped in temperature-controlled packaging
                    </li>
                    <li className="flex items-start">
                       <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                       Same-day dispatch for orders before 2PM
                    </li>
                    <li className="flex items-start">
                       <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                       Discrete, plain packaging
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

export default ProductDetail;