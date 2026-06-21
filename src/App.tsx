import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Search, 
  Plus, 
  Minus, 
  ShoppingCart, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Clock, 
  Sparkles, 
  Star, 
  ChevronUp, 
  Menu, 
  X, 
  HardHat, 
  CheckCircle, 
  Building2, 
  Users, 
  Award, 
  HelpCircle,
  HelpCircle as Activity,
  Settings
} from 'lucide-react';

import { PRODUCTS, TESTIMONIALS, WHY_CHOOSE_US } from './data';
import { CartItem, Product, Testimonial } from './types';
import LoadingScreen from './components/LoadingScreen';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import GalleryLightbox from './components/GalleryLightbox';
import QuoteModal from './components/QuoteModal';
import CartDrawer from './components/CartDrawer';
import Logo from './components/Logo';
import AdminPanel from './components/AdminPanel';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  // Website dynamic administration state configs loaded from localStorage/defaults
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('jkb_nuel_products');
    return cached ? JSON.parse(cached) : PRODUCTS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const cached = localStorage.getItem('jkb_nuel_testimonials');
    return cached ? JSON.parse(cached) : TESTIMONIALS;
  });

  const [companyInfo, setCompanyInfo] = useState(() => {
    const cached = localStorage.getItem('jkb_nuel_company_info');
    return cached ? JSON.parse(cached) : {
      phone1: "0708 348 6046",
      phone2: "0705 654 7590",
      email: "springnuel@gmail.com",
      address: "5 Oke Osho Junction, Epe, Lagos State",
      hours: "Mon - Sat: 7:30 AM - 6:00 PM",
      heroTitle: "Building Materials You Can Trust",
      heroSubtitle: "Premium Sand, Granite, Timber, Cement and Concrete Block Supply Across Lagos and Beyond.",
      heroTagline: "Quality Materials. Stronger Buildings.",
      deliveriesCount: 500,
      clientsCount: 100,
      categoriesCount: 5,
      supportAvailability: "24/7"
    };
  });

  // Database updater helpers
  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('jkb_nuel_products', JSON.stringify(newProducts));
  };

  const handleUpdateTestimonials = (newTestimonials: Testimonial[]) => {
    setTestimonials(newTestimonials);
    localStorage.setItem('jkb_nuel_testimonials', JSON.stringify(newTestimonials));
  };

  const handleUpdateCompanyInfo = (newCompanyInfo: any) => {
    setCompanyInfo(newCompanyInfo);
    localStorage.setItem('jkb_nuel_company_info', JSON.stringify(newCompanyInfo));
  };

  // Administration Routing States
  const [isAdminView, setIsAdminView] = useState(() => {
    const hash = window.location.hash.toLowerCase();
    const path = window.location.pathname.toLowerCase();
    return hash.includes('admin') || path.includes('/admin');
  });

  useEffect(() => {
    const handleUrlChange = () => {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      setIsAdminView(hash.includes('admin') || path.includes('/admin'));
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  const handleCloseAdmin = () => {
    // Clear hash and pathway
    window.location.hash = '';
    window.history.pushState(null, '', '/');
    setIsAdminView(false);
  };

  // Core Interface States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem('jkb_nuel_cart_items');
    return cached ? JSON.parse(cached) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteInitialMaterial, setQuoteInitialMaterial] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Quantitative counters state with increment animations
  const [deliveriesCount, setDeliveriesCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);
  const [categoriesCount, setCategoriesCount] = useState(0);

  // Synced local database items
  useEffect(() => {
    localStorage.setItem('jkb_nuel_cart_items', JSON.stringify(cart));
  }, [cart]);

  // Back to top button visibility toggle
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SEO & local schema markup injection
  useEffect(() => {
    // Page metadata title
    document.title = "JKB NUEL ENTERPRISES | Luxury Building Materials Supplier Lagos Nigeria";

    // Inject JSON-LD local business structured data for Lagos SEO authority
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "JKB NUEL ENTERPRISES",
      "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
      "@id": "https://springnuel.jkb-nuel.com",
      "url": "https://springnuel.jkb-nuel.com",
      "telephone": "07083486046",
      "email": "springnuel@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5 Oke Osho Junction",
        "addressLocality": "Epe",
        "addressRegion": "Lagos State",
        "addressCountry": "NG"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "6.5843",
        "longitude": "3.9839"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "07:30",
        "closes": "18:00"
      },
      "sameAs": [
        "https://wa.me/2347083486046"
      ]
    };

    const scriptId = "jkb-nuel-schema-jsonld";
    let scriptEle = document.getElementById(scriptId);
    if (!scriptEle) {
      scriptEle = document.createElement("script");
      scriptEle.setAttribute("type", "application/ld+json");
      scriptEle.setAttribute("id", scriptId);
      scriptEle.innerHTML = JSON.stringify(schemaMarkup);
      document.head.appendChild(scriptEle);
    }
  }, []);

  // Increment counters smoothly upon landing
  useEffect(() => {
    const endD = companyInfo.deliveriesCount || 500;
    const endC = companyInfo.clientsCount || 100;
    const endCat = companyInfo.categoriesCount || 5;

    const timer = setTimeout(() => {
      // Deliveries
      let startD = 0;
      const stepD = Math.max(1, Math.floor(endD / 30));
      const intervalD = setInterval(() => {
        startD += stepD;
        if (startD >= endD) {
          setDeliveriesCount(endD);
          clearInterval(intervalD);
        } else {
          setDeliveriesCount(startD);
        }
      }, 35);

      // Happy Clients
      let startC = 0;
      const stepC = Math.max(1, Math.floor(endC / 25));
      const intervalC = setInterval(() => {
        startC += stepC;
        if (startC >= endC) {
          setClientsCount(endC);
          clearInterval(intervalC);
        } else {
          setClientsCount(startC);
        }
      }, 50);

      // Categories
      let startCat = 0;
      const stepCat = Math.max(1, Math.floor(endCat / 5));
      const intervalCat = setInterval(() => {
        startCat += stepCat;
        if (startCat >= endCat) {
          setCategoriesCount(endCat);
          clearInterval(intervalCat);
        } else {
          setCategoriesCount(startCat);
        }
      }, 200);

    }, 2000); // delay until loader closes

    return () => clearTimeout(timer);
  }, [companyInfo]);

  // Filter products by category & keyword search queries
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesKeyword = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.subDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesKeyword;
  });

  // Cart operations
  const handleAddToCart = (product: Product, quantityToAdd: number) => {
    setCart((prevCart) => {
      const existingProductIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingProductIndex !== -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingProductIndex].quantity += quantityToAdd;
        return updatedCart;
      } else {
        return [...prevCart, { product, quantity: quantityToAdd }];
      }
    });

    // Toast indication block
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, newQuantity: number) => {
    setCart((prevCart) => 
      prevCart.map((item) => 
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleTriggerQuickQuote = (materialName?: string) => {
    if (materialName) {
      setQuoteInitialMaterial(materialName);
    } else {
      setQuoteInitialMaterial('');
    }
    setIsQuoteOpen(true);
  };

  // Pricing helper formatting NGN
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  if (isAdminView) {
    return (
      <div className="relative min-h-screen bg-zinc-50 text-zinc-900 selection:bg-[#D4AF37] selection:text-black">
        <LoadingScreen />
        <AdminPanel 
          onClose={handleCloseAdmin}
          products={products}
          onUpdateProducts={handleUpdateProducts}
          testimonials={testimonials}
          onUpdateTestimonials={handleUpdateTestimonials}
          companyInfo={companyInfo}
          onUpdateCompanyInfo={handleUpdateCompanyInfo}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-900 selection:bg-[#D4AF37] selection:text-black">
      <ScrollToTop />
      {/* 1. Loading Preloader Brand Entrance */}
      <LoadingScreen />

      {/* 2. Floating WhatsApp contact Action Button */}
      <FloatingWhatsApp />

      {/* 3. Top Header Information Announcement Strip (Nigerian / Lagos Regional Focus) */}
      <div className="bg-white border-b border-zinc-200 text-[10px] sm:text-xs text-zinc-600 py-2.5 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center font-heading tracking-widest font-semibold">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-zinc-900 transition-colors duration-300">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              Depots: {companyInfo.address}
            </span>
            <span className="flex items-center gap-1.5 hover:text-zinc-900 transition-colors duration-300">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              {companyInfo.hours}
            </span>
          </div>
          <div className="flex items-center gap-6 mt-2 sm:mt-0">
            <a href={`tel:${companyInfo.phone1.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 text-zinc-900 hover:text-[#D4AF37] transition-all">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
              {companyInfo.phone1}
            </a>
            {companyInfo.phone2 && (
              <a href={`tel:${companyInfo.phone2.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 text-zinc-900 hover:text-[#D4AF37] transition-all">
                {companyInfo.phone2}
              </a>
            )}
            <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-1.5 hover:text-zinc-900 transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              {companyInfo.email}
            </a>
          </div>
        </div>
      </div>

      {/* 4. Main Menu Glass Header Navigation */}
      <nav id="sticky-header" className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-zinc-200/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo / Title Mark */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <Logo variant="icon" size="sm" className="drop-shadow-[0_0_8px_rgba(212,175,55,0.2)]" />
            <div>
              <span className="font-serif font-black tracking-widest text-[#D4AF37] text-lg sm:text-xl uppercase block leading-none">
                JKB NUEL
              </span>
              <span className="text-[9px] text-zinc-600 font-sans tracking-[0.3em] uppercase font-bold mt-1 block">
                Enterprises
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8 font-heading font-bold text-xs uppercase tracking-widest text-zinc-700">
            <Link to="/" className="hover:text-[#D4AF37] cursor-pointer transition-colors">Home</Link>
            <Link to="/about" className="hover:text-[#D4AF37] cursor-pointer transition-colors">About</Link>
            <Link to="/" className="hover:text-[#D4AF37] cursor-pointer transition-colors">Products</Link>
            <Link to="/gallery" className="hover:text-[#D4AF37] cursor-pointer transition-colors">Gallery</Link>
            <Link to="/why-us" className="hover:text-[#D4AF37] cursor-pointer transition-colors">Why JKB</Link>
            <Link to="/testimonials" className="hover:text-[#D4AF37] cursor-pointer transition-colors">Testimonials</Link>
            <Link to="/contact" className="hover:text-[#D4AF37] cursor-pointer transition-colors">Contact</Link>
          </div>

          {/* Actions Pane */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Interactive Cart Button Indicator */}
            <button
              id="header-cart-icon-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-white border border-zinc-200 rounded-lg hover:border-[#D4AF37]/50 text-zinc-900 hover:text-[#D4AF37] transition-all cursor-pointer"
              title="Open building cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.reduce((sum, item) => sum + item.quantity, 0) > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-black font-mono font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center p-0.5 shadow-md">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* CTA action button */}
            <button
              id="header-quote-trigger"
              onClick={() => handleTriggerQuickQuote()}
              className="hidden sm:inline-flex px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#B28F27] hover:scale-105 active:scale-95 text-black font-heading font-black text-xs uppercase tracking-widest rounded-lg transition-transform duration-300 shadow-[0_4px_12px_rgba(212,175,55,0.2)] cursor-pointer"
            >
              Request A Quote
            </button>

            {/* Mobile Toggle icon menu */}
            <button
              id="mobile-navigation-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 bg-white border border-zinc-200 rounded-lg text-zinc-900 hover:text-[#D4AF37] cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-zinc-100 border-b border-zinc-200 overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4 font-heading font-bold text-xs uppercase tracking-widest">
                <Link to="/" className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">Home</Link>
                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">About Us</Link>
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">Products & Shop</Link>
                <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">Project Gallery</Link>
                <Link to="/why-us" onClick={() => setIsMobileMenuOpen(false)} className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">Why Partner With Us</Link>
                <Link to="/testimonials" onClick={() => setIsMobileMenuOpen(false)} className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">Customer Reviews</Link>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-left py-2 border-b border-zinc-300 hover:text-[#D4AF37]">Contact Depot</Link>
                
                <button
                  id="mobile-quote-trigger"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleTriggerQuickQuote();
                  }}
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#B28F27] text-black font-heading font-black text-xs uppercase tracking-widest text-center rounded-lg inline-block"
                >
                  Request A Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-1 flex flex-col">
      <Routes>
  <Route path="/" element={<>
{/* 5. Stunning Hero Section */}
      <section id="home-hero" className="relative min-h-[90vh] flex items-center justify-center py-20 overflow-hidden">
        
        {/* Background Visual representation of Sand and Tippers */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/whatsapp_logo_1781641802485.jpg"
            alt="WhatsApp background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 filter brightness-50"
          />
          {/* Deep dark cinematic linear overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 via-zinc-50/70 to-zinc-50" />
          <div className="absolute inset-0 bg-zinc-50/40" />
        </div>

        {/* Ambient Gold Mesh Spheres */}
        <div className="absolute left-1/4 top-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute right-1/4 bottom-1/4 w-[350px] h-[350px] bg-amber-400/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          
          {/* Label Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-zinc-100/80 border border-[#D4AF37]/30 rounded-full text-zinc-700 text-[10px] sm:text-xs tracking-widest uppercase font-heading font-black mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            Epe Lagos Premier Distribution Centre
          </motion.div>

           {/* Heading */}
          <motion.h1
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.9 }}
            className="text-4xl sm:text-5xl md:text-7xl font-heading font-black tracking-tight uppercase leading-tight sm:leading-none text-zinc-900 max-w-5xl"
          >
            {companyInfo.heroTitle.includes('Can Trust') ? (
              <>
                Building Materials <br />
                You Can <span className="text-gold-500 gold-text-gradient">Trust</span>
              </>
            ) : (
              companyInfo.heroTitle
            )}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="text-zinc-700 font-sans text-sm sm:text-md md:text-xl max-w-3xl mx-auto mt-6 leading-relaxed"
          >
            {companyInfo.heroSubtitle}
            <strong className="block text-[#D4AF37] mt-1 font-semibold tracking-wider font-heading uppercase text-xs sm:text-sm">
              {companyInfo.heroTagline}
            </strong>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 w-full max-w-md"
          >
            <button
              id="hero-request-quote-btn"
              onClick={() => handleTriggerQuickQuote()}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B28F27] hover:scale-105 active:scale-95 text-black font-heading font-black text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-transform duration-300 shadow-[0_5px_25px_rgba(212,175,55,0.35)] cursor-pointer"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            
            <a
              id="hero-call-now-btn"
              href="tel:07083486046"
              className="w-full sm:w-auto px-8 py-4 border border-zinc-700 hover:border-[#D4AF37] hover:text-[#D4AF37] hover:bg-zinc-100/60 transition-all rounded-lg text-xs font-heading font-black uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-[#D4AF37]" />
              Call Depot Now
            </a>
          </motion.div>

          {/* Animated counter metrics section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-12 mt-20 w-full max-w-5xl border-t border-zinc-300/80 pt-12"
          >
            {/* Delivery Counter */}
            <div id="counter-tile-deliveries" className="flex flex-col items-center p-3 sm:p-5 bg-white/40 border border-zinc-300 rounded-xl relative overflow-hidden group hover:border-[#D4AF37]/20 transition-colors">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-[#D4AF37]/50" />
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-3">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-mono font-black text-zinc-900 tracking-tight">
                {deliveriesCount === 500 ? '500+' : `${deliveriesCount}+`}
              </span>
              <span className="text-[10px] sm:text-xs text-zinc-500 font-heading uppercase tracking-widest font-black mt-2">
                Deliveries Made
              </span>
            </div>

            {/* Happy Clients */}
            <div id="counter-tile-happy-clients" className="flex flex-col items-center p-3 sm:p-5 bg-white/40 border border-zinc-300 rounded-xl relative overflow-hidden group hover:border-[#D4AF37]/20 transition-colors">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-[#D4AF37]/50" />
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-3">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-mono font-black text-zinc-900 tracking-tight">
                {clientsCount === 100 ? '100+' : `${clientsCount}+`}
              </span>
              <span className="text-[10px] sm:text-xs text-zinc-500 font-heading uppercase tracking-widest font-black mt-2">
                Happy Clients
              </span>
            </div>

            {/* Category count */}
            <div id="counter-tile-categories" className="flex flex-col items-center p-3 sm:p-5 bg-white/40 border border-zinc-300 rounded-xl relative overflow-hidden group hover:border-[#D4AF37]/20 transition-colors">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-[#D4AF37]/50" />
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-3">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-mono font-black text-zinc-900 tracking-tight">
                {categoriesCount === 5 ? '5+' : `${categoriesCount}+`}
              </span>
              <span className="text-[10px] sm:text-xs text-zinc-500 font-heading uppercase tracking-widest font-black mt-2">
                Categories
              </span>
            </div>

            {/* Support */}
            <div id="counter-tile-support" className="flex flex-col items-center p-3 sm:p-5 bg-white/40 border border-zinc-300 rounded-xl relative overflow-hidden group hover:border-[#D4AF37]/20 transition-colors">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-[#D4AF37]/50" />
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-3">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-mono font-black text-zinc-900 tracking-tight">
                24/7
              </span>
              <span className="text-[10px] sm:text-xs text-zinc-500 font-heading uppercase tracking-widest font-black mt-2">
                Customer Support
              </span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 6. High-end Regional Presence Informational Banner */}
      <div className="bg-white border-y border-zinc-200/60 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-zinc-900 text-sm font-heading font-extrabold uppercase tracking-widest">Site Haulage Dispatch Coordinates</h4>
              <p className="text-xs text-zinc-600 mt-1">Prompt tipper delivery across Lagos, Epe, Lekki, Ibeju, Ajah, Ikeja, and Outskirts State-line.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0 uppercase tracking-widest text-[11px] font-heading font-black">
            <span className="text-zinc-500">Need immediate rates?</span>
            <button
              id="banner-quote-trigger"
              onClick={() => handleTriggerQuickQuote()}
              className="px-5 py-2.5 bg-zinc-50 border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#D4AF37] hover:bg-zinc-100 transition-all rounded"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>

      
              {/* 8. PRODUCTS CATALOGUE & SALES CORNER (SHOPPING CART ENGINE) */}
      <section id="products-catalog-section" className="relative py-24 bg-zinc-100 border-t border-zinc-300">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section title */}
          <div className="text-center mb-16">
            <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase font-bold px-3 py-1 bg-zinc-100 border border-zinc-200 rounded-full inline-block">
              JKB DIRECT PRODUCTS OUTLET
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-zinc-900 uppercase mt-4">
              Premium <span className="text-gold-500 gold-text-gradient">Materials Depot</span>
            </h2>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
            <p className="text-zinc-600 text-sm md:text-base max-w-2xl mx-auto mt-4">
              Select premium items to load directly into your Quote or Shopping Cart. Redirection to WhatsApp handles order dispatches.
            </p>
          </div>

          {/* Filtering and Instant Keyword Search Controls Grid */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 mb-12 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Keyword Search Input */}
              <div className="lg:col-span-4 relative">
                <span className="absolute left-3 top-3 text-zinc-500">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  id="product-search-input"
                  type="text"
                  placeholder="Search sand, cement, timbers, blocks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/50 rounded-lg py-2.5 pl-10 pr-4 text-xs text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 transition-all font-sans"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 hover:text-[#D4AF37]"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Slider / Category selection buttons */}
              <div id="category-scroller" className="lg:col-span-8 flex flex-wrap items-center gap-2 overflow-x-auto no-scrollbar">
                {[
                  { key: 'all', label: 'All Materials' },
                  { key: 'sand_granite', label: 'Sand & Granite' },
                  { key: 'timber', label: 'Timber & Planks' },
                  { key: 'blocks', label: 'Concrete Blocks' },
                  { key: 'cement', label: 'Cement Supply' },
                  { key: 'general', label: 'General / Steel' }
                ].map((category) => (
                  <button
                    id={`filter-btn-${category.key}`}
                    key={category.key}
                    onClick={() => setSelectedCategory(category.key)}
                    className={`px-4 py-2 text-[10px] font-heading font-black uppercase tracking-widest rounded-lg border transition-all duration-300 cursor-pointer ${
                      selectedCategory === category.key
                        ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_4px_10px_rgba(212,175,55,0.2)]'
                        : 'bg-zinc-50 text-zinc-600 border-zinc-200/80 hover:border-[#D4AF37]/30 hover:text-zinc-900'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

            </div>
          </div>

          {/* Product Items Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  id={`product-card-${product.id}`}
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white border border-zinc-200/80 rounded-xl overflow-hidden group hover:border-[#D4AF37]/20 flex flex-col justify-between transition-all duration-300 h-full relative"
                >
                  
                  {/* Image container with category badge */}
                  <div className="relative aspect-video overflow-hidden bg-white shrink-0 border-b border-zinc-300">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transform scale-103 group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    
                    {/* Dark gradient mapping over bottom image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent opacity-40 pointer-events-none" />

                    <span className="absolute top-3 left-3 bg-black/80 border border-[#D4AF37]/35 text-[#D4AF37] text-[8px] font-mono tracking-widest uppercase py-1 px-2.5 rounded-full backdrop-blur-md">
                      {product.category.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Body particulars */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      {/* Name / Heading */}
                      <h3 className="text-zinc-900 font-heading font-extrabold text-sm uppercase tracking-wider group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                        {product.name}
                      </h3>
                      
                      <div className="h-[1px] bg-zinc-100 my-2.5" />

                      {/* Description */}
                      <p className="text-zinc-600 text-xs font-sans line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      <p className="text-zinc-500 text-[10px] font-sans mt-2 italic leading-relaxed">
                        {product.subDescription}
                      </p>

                      {/* Spec features list tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3.5">
                        {product.features.slice(0, 2).map((item, idx) => (
                          <span key={idx} className="bg-zinc-100 border border-zinc-200/80 text-zinc-500 text-[9px] font-heading font-medium uppercase tracking-wider px-2 py-0.5 rounded">
                            • {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom balance actions */}
                    <div>
                      <div className="h-[1px] bg-zinc-200/80 my-3.5" />
                      
                      <div className="flex items-end justify-between">
                        <div>
                          <span className="text-zinc-500 text-[9px] font-mono uppercase tracking-widest block font-medium">Est Rate</span>
                          <span className="text-[#D4AF37] text-md font-mono font-black tracking-tight mt-0.5 block">
                            {formatNaira(product.price)}
                          </span>
                          <span className="text-[9px] text-[#A0A0A0] font-sans block tracking-tight">
                            {product.unit}
                          </span>
                        </div>

                        {/* Interactive cart addition button */}
                        <button
                          id={`add-to-cart-${product.id}`}
                          onClick={() => handleAddToCart(product, 1)}
                          className="px-3.5 py-2.5 bg-[#D4AF37] hover:bg-[#B28F27] text-black font-heading font-black text-[10px] uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" /> Add To Cart
                        </button>
                      </div>

                      {/* Request instant localized Quote specifically for this product */}
                      <button
                        id={`request-specific-quote-${product.id}`}
                        onClick={() => handleTriggerQuickQuote(product.name)}
                        className="mt-3.5 w-full text-center py-2 bg-transparent hover:bg-zinc-100 border border-zinc-200/80 hover:border-[#D4AF37]/20 text-[#A0A0A0] hover:text-[#D4AF37] font-heading font-bold text-[9px] uppercase tracking-widest rounded transition-all cursor-pointer"
                      >
                        Request Specific Quote
                      </button>
                    </div>

                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty search results state */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white border border-zinc-200 rounded-xl">
              <span className="text-zinc-500 font-heading text-xs uppercase tracking-widest block">No products matched your search keyword.</span>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#B28F27] text-black text-[10px] font-heading font-black uppercase tracking-widest rounded-lg transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

        </div>
      </section>

                      </>} />
  <Route path="/about" element={<>
{/* 7. Detailed About Us Segment */}
      <section id="about-us-section" className="relative py-24 bg-zinc-50 overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Grid Column Left */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-200 bg-white p-2 aspect-[4/5] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.1),transparent)] flex items-center justify-center">
              
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600&auto=format&fit=crop"
                alt="JKB NUEL Building sand concrete structure depot Lagos"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700 pointer-events-none opacity-80"
              />

              {/* Floating Badge detailing location */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/90 border border-[#D4AF37]/50 rounded-xl p-5 w-[85%] text-center backdrop-blur-md">
                <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase font-semibold block">HEADQUARTERS DEPOT</span>
                <p className="text-xs text-zinc-900 uppercase font-heading font-extrabold tracking-widest mt-1.5">Epe, Lagos State Nigeria</p>
                <span className="text-[10px] text-zinc-500 block mt-1 tracking-tight font-sans">Serving all parts of Southwestern State Regions.</span>
              </div>
            </div>

            {/* Secondary Abstract gold overlapping trim */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#D4AF37]/40 rounded-tl-xl pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#D4AF37]/40 rounded-br-xl pointer-events-none" />
          </div>

          {/* Text Content Column Right */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#D4AF37]/20 rounded-full text-[#D4AF37] text-[10px] tracking-widest uppercase font-heading font-bold mb-4">
                <HardHat className="w-3.5 h-3.5" /> Established integrity
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-zinc-900 uppercase sm:leading-tight">
                About JKB <span className="text-gold-500 gold-text-gradient">Nuel Enterprises</span>
              </h2>
              <div className="w-16 h-1 bg-[#D4AF37] mt-4 rounded-full" />
            </div>

            <p className="text-zinc-700 text-sm md:text-base leading-relaxed font-sans mt-6">
              We are a trusted supplier of quality building materials serving contractors, engineers, developers, and homeowners. We provide reliable delivery, competitive pricing, and premium construction materials for projects of all sizes.
            </p>

            {/* Split Mission & Vision blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
              
              {/* Mission */}
              <div id="about-mission-block" className="bg-white p-6 rounded-xl border border-zinc-200/80 hover:border-[#D4AF37]/15 transition-all">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-4">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h3 className="text-zinc-900 font-heading font-extrabold text-sm uppercase tracking-widest">Our Mission</h3>
                <p className="text-zinc-600 text-xs mt-2.5 font-sans leading-relaxed">
                  To provide quality building materials with exceptional service and dependable delivery.
                </p>
              </div>

              {/* Vision */}
              <div id="about-vision-block" className="bg-white p-6 rounded-xl border border-zinc-200/80 hover:border-[#D4AF37]/15 transition-all">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-zinc-900 font-heading font-extrabold text-sm uppercase tracking-widest">Our Vision</h3>
                <p className="text-zinc-600 text-xs mt-2.5 font-sans leading-relaxed">
                  To become one of Nigeria's leading building material suppliers.
                </p>
              </div>

            </div>

            {/* Slogan assurance footer */}
            <div className="flex items-center gap-3.5 pt-6 border-t border-zinc-300">
              <span className="text-[#D4AF37] text-xs font-mono font-semibold tracking-wider uppercase">Value Assurance:</span>
              <span className="text-zinc-500 text-xs font-heading font-bold uppercase tracking-widest">Washed Sand • Sturdy Blocks • Density Lumber</span>
            </div>
          </div>

        </div>
      </section>

                      </>} />
  <Route path="/why-us" element={<>
{/* 9. WHY PARTNER WITH US / ACCREDITATION OF QUALITY */}
      <section id="why-choose-us-section" className="relative py-24 bg-zinc-50 border-t border-zinc-300">
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Info board column left */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase font-bold px-3 py-1 bg-zinc-100 border border-zinc-200 rounded-full inline-block mb-4">
                  THE GOLD STANDARD
                </span>
                <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-zinc-900 uppercase leading-tight sm:leading-none">
                  Why Pick His <br />
                  <span className="text-gold-500 gold-text-gradient">Materials?</span>
                </h2>
                <div className="w-16 h-1 bg-[#D4AF37] mt-4 rounded-full" />
              </div>
              <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed font-sans">
                In civil construction, slight drops in sand quality or block density yield catastrophic foundation failure. JKB NUEL ENTERPRISES structures are protected by zero compromise supply chains.
              </p>
              <div className="bg-white border border-zinc-200/80 p-5 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-gold-500 text-xs font-heading font-extrabold uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" /> 100% Quality Mandate
                </div>
                <p className="text-zinc-500 text-[11px] leading-relaxed">
                  Every metric, yard load of aggregate, and sand dump is cataloged under physical check. Weight parameters are guaranteed at the scale.
                </p>
              </div>
            </div>

            {/* Premium Interactive grid column right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((item, index) => (
                <div
                  id={`why-tile-${index}`}
                  key={index}
                  className="bg-white border border-zinc-200/60 p-6 rounded-xl hover:border-[#D4AF37]/20 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-lg flex items-center justify-center text-[#D4AF37] mb-5 font-mono font-bold text-sm">
                      {item.icon === 'Naira' ? <span className="text-[#D4AF37] font-mono leading-none">₦</span> : <ShieldCheck className="w-5 h-5"/>}
                    </div>
                    <h3 className="text-zinc-900 font-heading font-extrabold text-sm uppercase tracking-widest leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-zinc-600 text-[11px] font-sans mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

                      </>} />
  <Route path="/gallery" element={<>
{/* 10. LUXURY PROJECT GALLERY (PORTFOLIO GRID LIGHTBOX) */}
      <GalleryLightbox />

                      </>} />
  <Route path="/testimonials" element={<>
{/* 11. ACCENTED DYNAMIC TESTIMONIALS CORNER */}
      <section id="testimonials-grid-section" className="relative py-24 bg-zinc-100 border-t border-zinc-300">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase font-bold px-3 py-1 bg-zinc-100 border border-zinc-200 rounded-full inline-block">
              ENGINEER & CUSTOMER ACCREDITATIONS
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-zinc-900 uppercase mt-4">
              Praise From The <span className="text-gold-500 gold-text-gradient">Field</span>
            </h2>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
            <p className="text-zinc-600 text-sm md:text-base max-w-2xl mx-auto mt-4">
              Real testimonials from active structural engineers, home builders, and project managers in Lagos, Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div
                id={`testimonial-tile-${test.id}`}
                key={test.id}
                className="bg-white border border-zinc-200/80 p-8 rounded-xl flex flex-col justify-between relative group hover:border-[#D4AF37]/20 transition-all"
              >
                
                {/* Custom top decorative element */}
                <div className="absolute top-6 right-8 text-gold-500/10 font-heading font-black text-6xl select-none">“</div>
                
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>

                  {/* Body Text */}
                  <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed font-sans italic">
                    "{test.text}"
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-300 flex items-center justify-between">
                  <div>
                    <h4 className="text-zinc-900 font-heading font-extrabold text-xs uppercase tracking-widest">
                      {test.name}
                    </h4>
                    <span className="text-[#D4AF37] text-[9px] font-sans tracking-wide block mt-1 uppercase font-medium">
                      {test.role}
                    </span>
                    {test.company && (
                      <span className="text-zinc-600 text-[9px] font-mono block mt-0.5 uppercase tracking-wider">
                        {test.company}
                      </span>
                    )}
                  </div>

                  <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-500 font-heading font-bold text-xs">
                    {test.name.charAt(0)}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

                      </>} />
  <Route path="/contact" element={<>
{/* 12. DETAILED HIGH-END CONTACT BLOCK with Integrated Mock Map view */}
      <section id="contact-us-block" className="relative py-24 bg-zinc-50 border-t border-zinc-300">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Info board channel column left */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase font-bold px-3 py-1 bg-zinc-100 border border-zinc-200 rounded-full inline-block mb-4">
                  DIRECT CLIENT GATEWAY
                </span>
                <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-zinc-900 uppercase">
                  Contact <span className="text-gold-500 gold-text-gradient">Depot</span>
                </h2>
                <div className="w-16 h-1 bg-[#D4AF37] mt-4 rounded-full" />
                <p className="text-zinc-600 text-xs sm:text-sm mt-4 font-sans leading-relaxed">
                  Got questions or ready to organize bulk supply coordinates? Reach JKB NUEL Enterprises direct lines or request a free consultant call.
                </p>
              </div>

              {/* Direct lists */}
              <div className="space-y-4">
                
                {/* Physical address Map link */}
                <div className="flex gap-4 p-4 bg-white border border-zinc-200 rounded-xl group hover:border-[#D4AF37]/15 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[9.5px] font-mono tracking-widest uppercase block font-semibold">Head Office & Yard Depot</span>
                    <p className="text-zinc-700 text-xs leading-relaxed uppercase font-heading font-black tracking-wider mt-1.5">
                      {companyInfo.address}, Nigeria
                    </p>
                  </div>
                </div>

                {/* Phoning list */}
                <div className="flex gap-4 p-4 bg-white border border-zinc-200 rounded-xl group hover:border-[#D4AF37]/15 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[9.5px] font-mono tracking-widest uppercase block font-semibold">Direct Dispatches Hotlines</span>
                    <div className="flex flex-col gap-1 mt-1.5 font-heading font-black tracking-widest text-[#D4AF37] text-xs">
                      <a href={`tel:${companyInfo.phone1.replace(/\s+/g, '')}`} className="hover:text-zinc-900 transition-colors">{companyInfo.phone1} (WhatsApp enabled)</a>
                      {companyInfo.phone2 && (
                        <a href={`tel:${companyInfo.phone2.replace(/\s+/g, '')}`} className="hover:text-zinc-900 transition-colors">{companyInfo.phone2}</a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email address Link */}
                <div className="flex gap-4 p-4 bg-white border border-zinc-200 rounded-xl group hover:border-[#D4AF37]/15 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[9.5px] font-mono tracking-widest uppercase block font-semibold">Electronic Correspondence</span>
                    <a href={`mailto:${companyInfo.email}`} className="text-zinc-700 text-xs hover:text-[#D4AF37] font-semibold tracking-wider block mt-1.5">
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

              </div>

              {/* Instant WhatsApp chat and Calling shortcuts */}
              <div className="flex gap-3 pt-4">
                <a
                  id="direct-wa-call"
                  href="https://wa.me/2347083486046?text=Hello%20JKB%20Nuel%20Enterprises"
                  target="_blank"
                  className="flex-1 py-3 bg-[#25D366] hover:bg-[#128C7E] text-black text-center font-heading font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 shadow-md"
                >
                  WhatsApp Depot
                </a>
                <a
                  id="direct-phone-call"
                  href="tel:07083486046"
                  className="flex-1 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-center border border-zinc-200 font-heading font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> Call Direct
                </a>
              </div>

            </div>

            {/* Simulated Interactive Map Block Column Right */}
            <div className="lg:col-span-7 w-full h-full">
              <div className="bg-white border border-zinc-200 p-2 rounded-2xl relative aspect-[16/10] overflow-hidden group">
                
                {/* Visual Representation of Map coordinates with premium overlays */}
                <div className="absolute inset-0 z-0 bg-neutral-900 border border-zinc-200 rounded-xl overflow-hidden flex items-center justify-center">
                  
                  {/* Subtle Grid backdrop simulating styled map layout */}
                  <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_14px]" />
                  
                  {/* Background imagery of Lekki / Victoria Island coastal road segments */}
                  <img
                    src="https://images.unsplash.com/photo-1578345218746-50a229b3d0f8?q=80&w=800&auto=format&fit=crop"
                    alt="Map mockup background representing Lagos regional dispatch paths"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-20 filter saturate-50"
                  />

                  {/* Absolute visual address bubble pointing Epe Lagos */}
                  <div className="absolute z-10 p-5 bg-zinc-50/95 border-2 border-[#D4AF37]/50 rounded-xl text-center shadow-xl max-w-sm">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 mx-auto flex items-center justify-center text-[#D4AF37] mb-2 relative">
                      <MapPin className="w-4.5 h-4.5" />
                      <span className="absolute inset-0 rounded-full bg-[#D4AF37]/35 animate-ping pointer-events-none" />
                    </div>
                    <span className="text-[#D4AF37] font-mono text-[9px] tracking-widest uppercase font-extrabold">JKB NUEL OFFICE</span>
                    <h4 className="text-zinc-900 text-xs font-heading font-extrabold uppercase mt-1">Epe Yard Core Depot</h4>
                    <p className="text-zinc-500 text-[10px] mt-1">5 Oke Osho Junction, Epe State Highway, Lagos</p>
                    
                    <a
                      href="https://maps.google.com/?q=Oke+Osho+Junction+Epe+Lagos"
                      target="_blank"
                      className="mt-3.5 inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-zinc-900 font-heading font-black text-[9px] uppercase tracking-wider transition-colors"
                    >
                      Open Google Maps <ArrowRight className="w-3" />
                    </a>
                  </div>

                </div>

                {/* Trim outline gold accent */}
                <div className="absolute inset-2 border border-zinc-200 pointer-events-none rounded-xl" />
              </div>
            </div>

          </div>

        </div>
      </section>
  </>} />
</Routes>
</main>

{/* 13. PRESTIGIOUS BRAND FOOTER */}
      <footer className="relative bg-zinc-200 border-t border-zinc-300 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Newsletter Segment */}
          <div className="md:col-span-12 mb-2 pb-8 border-b border-zinc-300/60 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h4 className="text-zinc-900 font-heading font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#D4AF37]" />
                Subscribe to our Newsletter
              </h4>
              <p className="text-zinc-500 text-xs leading-relaxed">Stay updated with the latest aggregate prices, stock availability, and special discounts delivered directly to your inbox.</p>
            </div>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const email = formData.get('email') as string;
                if(email) {
                  const subs = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
                  if(!subs.includes(email)) {
                    localStorage.setItem('newsletter_subscribers', JSON.stringify([...subs, email]));
                    alert('Successfully subscribed to the newsletter! We will keep you updated.');
                  } else {
                    alert('This email is already subscribed to our newsletter.');
                  }
                  (e.target as HTMLFormElement).reset();
                }
              }}
              className="flex w-full md:max-w-md gap-2"
            >
              <input 
                type="email" 
                name="email"
                required
                placeholder="Enter your email address..."
                className="flex-1 bg-white border border-zinc-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-zinc-900 placeholder-zinc-400 transition-shadow"
              />
              <button 
                type="submit"
                className="px-6 py-3 bg-[#D4AF37] hover:bg-[#b5922c] text-black font-bold text-xs uppercase tracking-widest rounded-lg transition-all cursor-pointer whitespace-nowrap shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] active:scale-95 flex items-center gap-2"
              >
                Sign Up
              </button>
            </form>
          </div>

          {/* Logo Brand Segment */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <Logo variant="icon" size="sm" className="drop-shadow-[0_0_8px_rgba(212,175,55,0.2)]" />
              <div>
                <span className="font-serif font-black tracking-widest text-[#D4AF37] text-md uppercase block">
                  JKB NUEL ENTERPRISES
                </span>
                <span className="text-[10px] text-zinc-500 font-sans tracking-[0.2em] uppercase font-bold mt-1 block">
                  Supply • Sales • Distribution
                </span>
              </div>
            </div>

            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
              We provide supreme aggregates, vibrated hollow concrete bricks, cured Dangote/BUA cement bags and straight-grained seasoned lumber. Supporting Nigeria's structural developers daily.
            </p>

            <span className="block text-gold-500 text-[11px] font-heading font-bold uppercase tracking-widest">
              QUALITY MATERIALS. STRONGER BUILDINGS.
            </span>
          </div>

          {/* Quick linkages lists */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-zinc-900 font-heading font-black text-xs uppercase tracking-widest border-b border-zinc-300 pb-2">Navigation</h4>
            <div className="flex flex-col gap-2.5 text-zinc-500 text-xs font-heading font-bold uppercase tracking-wider">
              <Link to="/" className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Home</Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">About Us</Link>
              <Link to="/" className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Products catalog</Link>
              <Link to="/gallery" className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Gallery Lightbox</Link>
              <Link to="/why-us" className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Why Pick JKB</Link>
              <Link to="/testimonials" className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Testimonials</Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Contact Depot</Link>
            </div>
          </div>

          {/* Materials direct quick triggers */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-zinc-900 font-heading font-black text-xs uppercase tracking-widest border-b border-zinc-300 pb-2">Direct Supplies</h4>
            <div className="flex flex-col gap-2.5 text-zinc-500 text-xs font-heading font-semibold uppercase tracking-wider">
              <Link to="/?category=sand_granite" onClick={() => setSelectedCategory('sand_granite')} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Premium Sharp Sand</Link>
              <Link to="/?category=sand_granite" onClick={() => setSelectedCategory('sand_granite')} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">3/4 Crushed Granite</Link>
              <Link to="/?category=blocks" onClick={() => setSelectedCategory('blocks')} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">9-Inch Hollow Vibrated Blocks</Link>
              <Link to="/?category=timber" onClick={() => setSelectedCategory('timber')} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Itara & Teak Timber Planks</Link>
              <Link to="/?category=cement" onClick={() => setSelectedCategory('cement')} className="text-left hover:text-zinc-900 transition-colors cursor-pointer">Dangote & BUA Cement Bags</Link>
            </div>
          </div>

          {/* Location / Lagos outline */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-zinc-900 font-heading font-black text-xs uppercase tracking-widest border-b border-zinc-910 pb-2">Depot Particulars</h4>
            <div className="space-y-4 text-xs font-sans text-zinc-500 leading-relaxed">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{companyInfo.address}, Nigeria.</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{companyInfo.hours}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{companyInfo.phone1} {companyInfo.phone2 ? `| ${companyInfo.phone2}` : ''}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-300 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-zinc-650 text-[10px] font-mono uppercase tracking-widest flex items-center justify-center gap-2">
            <span>&copy; {new Date().getFullYear()} JKB NUEL ENTERPRISES. ALL RIGHTS RESERVED.</span>
            <span className="text-zinc-800">|</span>
            <a 
              href="#admin" 
              className="text-zinc-700 hover:text-[#D4AF37] transition-all flex items-center gap-1"
              title="Staff Control Panel Gateway"
            >
              <Settings className="w-3 h-3" />
              <span>Control Panel</span>
            </a>
          </p>
          <div className="flex items-center gap-4 text-[#D4AF37] hover:text-zinc-900 text-[10px] uppercase font-mono tracking-widest transition-all">
            <span>Quality Materials.</span>
            <span>Stronger Buildings.</span>
          </div>
        </div>
      </footer>

      {/* 14. Responsive Back To Top Trigger Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="back-to-top-btn"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 left-6 z-40 p-3 bg-zinc-100 border border-zinc-200 text-[#D4AF37] hover:text-[#0B0B0B] hover:bg-[#D4AF37] hover:border-[#D4AF37] rounded-lg transition-all shadow-xl cursor-pointer"
            title="Scroll to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 15. Standardize Cart items side-drawer Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* 16. Standardize Quote popup Estimation panel */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialMaterial={quoteInitialMaterial}
      />

    </div>
  );
}
