import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  User, 
  Mail, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  ArrowLeft, 
  LogOut, 
  Settings, 
  Check, 
  Truck, 
  Phone, 
  MapPin, 
  Sparkles, 
  X, 
  Eye, 
  EyeOff, 
  HelpCircle,
  Clock,
  PlusCircle,
  FileText
} from 'lucide-react';
import { Product, Testimonial } from '../types';
import Logo from './Logo';

interface AdminPanelProps {
  onClose: () => void;
  products: Product[];
  onUpdateProducts: (newProducts: Product[]) => void;
  testimonials: Testimonial[];
  onUpdateTestimonials: (newTestimonials: Testimonial[]) => void;
  companyInfo: any;
  onUpdateCompanyInfo: (newCompanyInfo: any) => void;
}

export default function AdminPanel({
  onClose,
  products,
  onUpdateProducts,
  testimonials,
  onUpdateTestimonials,
  companyInfo,
  onUpdateCompanyInfo,
}: AdminPanelProps) {
  // Authentication States
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('jkb_nuel_admin_logged_in') === 'true';
  });
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Automatically switch to sign-up if no admin account exists in localStorage
  useEffect(() => {
    const existing = localStorage.getItem('jkb_nuel_admin_account');
    if (!existing) {
      setAuthMode('signup');
    } else {
      setAuthMode('login');
    }
  }, []);

  // Handle Authentication submit
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (authMode === 'signup') {
      if (!email || !password || !fullName) {
        setAuthError('Please fill in all fields.');
        return;
      }
      if (password.length < 6) {
        setAuthError('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }

      // Save admin to localStorage
      const newAdmin = { fullName, email, password };
      localStorage.setItem('jkb_nuel_admin_account', JSON.stringify(newAdmin));
      setAuthSuccess('Account registered successfully! You can now log in.');
      setAuthMode('login');
      // Clear password states
      setPassword('');
      setConfirmPassword('');
    } else {
      // Login mode
      if (!email || !password) {
        setAuthError('Please fill in all coordinates.');
        return;
      }

      const registeredAdminRaw = localStorage.getItem('jkb_nuel_admin_account');
      let adminEmail = 'springnuel@gmail.com';
      let adminPassword = 'admin';

      if (registeredAdminRaw) {
        try {
          const admin = JSON.parse(registeredAdminRaw);
          adminEmail = admin.email || adminEmail;
          adminPassword = admin.password || adminPassword;
        } catch (err) {
          // ignore JSON parse error, fall back to defaults
        }
      } else {
        setAuthError('No credentials found. Please sign up first.');
        return;
      }

      if (adminEmail.toLowerCase() === email.trim().toLowerCase() && adminPassword === password) {
        sessionStorage.setItem('jkb_nuel_admin_logged_in', 'true');
        setIsLoggedIn(true);
      } else {
        setAuthError('Invalid credentials. Please verify your email and password.');
      }
    }
  };

  // Log out handler
  const handleLogout = () => {
    sessionStorage.removeItem('jkb_nuel_admin_logged_in');
    setIsLoggedIn(false);
    setAuthSuccess('');
  };

  // Active Dashboard section tab
  const [activeTab, setActiveTab] = useState<'hero' | 'products' | 'contact' | 'testimonials'>('hero');

  // Hero & General Text States
  const [heroTitle, setHeroTitle] = useState(companyInfo.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(companyInfo.heroSubtitle);
  const [heroTagline, setHeroTagline] = useState(companyInfo.heroTagline);
  const [deliveriesCount, setDeliveriesCount] = useState(companyInfo.deliveriesCount);
  const [clientsCount, setClientsCount] = useState(companyInfo.clientsCount);
  const [categoriesCount, setCategoriesCount] = useState(companyInfo.categoriesCount);
  const [supportAvailability, setSupportAvailability] = useState(companyInfo.supportAvailability);

  // Address and contacts editing states
  const [phone1, setPhone1] = useState(companyInfo.phone1);
  const [phone2, setPhone2] = useState(companyInfo.phone2);
  const [companyEmail, setCompanyEmail] = useState(companyInfo.email);
  const [companyAddress, setCompanyAddress] = useState(companyInfo.address);
  const [hours, setHours] = useState(companyInfo.hours);

  // Products state for editor
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNewProduct, setIsAddingNewProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'sand_granite',
    description: '',
    subDescription: '',
    price: 0,
    unit: '',
    features: [''],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop'
  });

  // Testimonials editing state
  const [newTestimonial, setNewTestimonial] = useState<Partial<Testimonial>>({
    name: '',
    role: '',
    company: '',
    text: '',
    rating: 5
  });
  const [isAddingTestimonial, setIsAddingTestimonial] = useState(false);

  // Save changes handler for standard info
  const handleSaveGeneralInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...companyInfo,
      heroTitle,
      heroSubtitle,
      heroTagline,
      deliveriesCount: Number(deliveriesCount),
      clientsCount: Number(clientsCount),
      categoriesCount: Number(categoriesCount),
      supportAvailability,
      phone1,
      phone2,
      email: companyEmail,
      address: companyAddress,
      hours
    };
    onUpdateCompanyInfo(updated);
    setAuthSuccess('Company and Hero information updated successfully!');
    // Clear notification after 4s
    setTimeout(() => setAuthSuccess(''), 4000);
  };

  // Product save / edit actions
  const handleStartEditProduct = (p: Product) => {
    setEditingProduct({ ...p });
    setIsAddingNewProduct(false);
  };

  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const index = products.findIndex(p => p.id === editingProduct.id);
    if (index !== -1) {
      const updatedProducts = [...products];
      updatedProducts[index] = editingProduct;
      onUpdateProducts(updatedProducts);
      setEditingProduct(null);
      setAuthSuccess('Product updated successfully!');
      setTimeout(() => setAuthSuccess(''), 4000);
    }
  };

  const handleAddNewProductClick = () => {
    setIsAddingNewProduct(true);
    setEditingProduct(null);
    setNewProduct({
      id: 'prod-' + Date.now(),
      name: '',
      category: 'sand_granite',
      description: '',
      subDescription: '',
      price: 0,
      unit: 'per 20-Ton Tipper Truck',
      features: ['High compelling index', 'Direct yard delivery'],
      image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=600&auto=format&fit=crop'
    });
  };

  const handleSaveNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert('Please provide product name and price.');
      return;
    }

    const completeProduct: Product = {
      id: newProduct.id || ('prod-' + Date.now()),
      name: newProduct.name,
      category: newProduct.category || 'sand_granite',
      description: newProduct.description || '',
      subDescription: newProduct.subDescription || '',
      price: Number(newProduct.price),
      unit: newProduct.unit || 'per unit',
      features: newProduct.features || [],
      image: newProduct.image || 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=600&auto=format&fit=crop'
    };

    onUpdateProducts([...products, completeProduct]);
    setIsAddingNewProduct(false);
    setAuthSuccess('New product added successfully!');
    setTimeout(() => setAuthSuccess(''), 4000);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you absolutely sure you want to delete this product? This action cannot be undone.')) {
      const filtered = products.filter(p => p.id !== productId);
      onUpdateProducts(filtered);
      setAuthSuccess('Product deleted successfully.');
      setTimeout(() => setAuthSuccess(''), 4000);
    }
  };

  // Testimonials operations
  const handleAddNewTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonial.name || !newTestimonial.text) {
      alert('Please enter advocate name and review text.');
      return;
    }

    const item: Testimonial = {
      id: 'test-' + Date.now(),
      name: newTestimonial.name,
      role: newTestimonial.role || 'Project Developer',
      company: newTestimonial.company || '',
      text: newTestimonial.text,
      rating: Number(newTestimonial.rating || 5)
    };

    onUpdateTestimonials([...testimonials, item]);
    setNewTestimonial({ name: '', role: '', company: '', text: '', rating: 5 });
    setIsAddingTestimonial(false);
    setAuthSuccess('Review added successfully!');
    setTimeout(() => setAuthSuccess(''), 4000);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      const filtered = testimonials.filter(t => t.id !== id);
      onUpdateTestimonials(filtered);
      setAuthSuccess('Testimonial deleted.');
      setTimeout(() => setAuthSuccess(''), 4000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-50 text-zinc-900 flex flex-col font-sans">
      
      {/* Dynamic Gold-Glow ambient bubbles */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />

      {/* 1. Header with back link */}
      <header className="h-20 shrink-0 border-b border-[#D4AF37]/15 bg-white/80 backdrop-blur-md sticky top-0 px-6 sm:px-10 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 border border-zinc-200 rounded-lg text-zinc-600 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all cursor-pointer flex items-center justify-center"
            title="Leave Admin Console"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <Logo variant="icon" size="sm" className="drop-shadow-[0_0_8px_rgba(212,175,55,0.15)]" />
            <div>
              <div className="serif text-xl sm:text-2xl font-bold tracking-tight"><span className="text-[#D4AF37]">Admin</span> Console</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">JKB Nuel Enterprises</div>
            </div>
          </div>
        </div>

        {isLoggedIn && (
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-2 text-xs text-zinc-600 border border-zinc-200 px-3.5 py-1.5 rounded-full bg-white">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Active Session
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-zinc-200 rounded-lg text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </header>

      {/* Main Container */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 relative z-10 flex flex-col items-center justify-center">
        
        {/* Unauthenticated State - Login / Signup form with Sleek Theme UI */}
        {!isLoggedIn ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md glass p-8 sm:p-10 rounded-2xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-[#D4AF37]/25"
          >
            {/* Shimmer overlay effect */}
            <div className="absolute -inset-2 bg-[linear-gradient(45deg,transparent,rgba(212,175,55,0.03),transparent)] rotate-45 transform pointer-events-none" />

            <div className="text-center mb-8">
              <Logo variant="icon" size="md" className="mx-auto mb-4 drop-shadow-[0_0_12px_rgba(212,175,55,0.15)]" />
              <h2 className="serif text-2xl font-bold text-zinc-900 mb-2">
                {authMode === 'signup' ? 'Create Administrator Account' : 'Staff Access Verification'}
              </h2>
              <p className="text-zinc-600 text-xs tracking-wider uppercase font-semibold">
                {authMode === 'signup' ? 'Register primary master credentials' : 'Enter security credentials'}
              </p>
            </div>

            {/* Error & Success indicators */}
            <AnimatePresence mode="wait">
              {authError && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-rose-500/10 border border-rose-500/20 text-rose-300 p-3 rounded-lg text-xs font-semibold mb-6 text-center"
                >
                  {authError}
                </motion.div>
              )}
              {authSuccess && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 p-3 rounded-lg text-xs font-semibold mb-6 text-center"
                >
                  {authSuccess}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleAuthSubmit} className="space-y-5">
              {authMode === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Full Admin Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-650 focus:outline-none focus:border-[#D4AF37]/60"
                      placeholder="e.g. Samuel Nuel"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Email Coordinates</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="email"
                    className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-650 focus:outline-none focus:border-[#D4AF37]/60"
                    placeholder="springnuel@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Security Token / Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-10 text-sm text-zinc-900 placeholder-zinc-650 focus:outline-none focus:border-[#D4AF37]/60"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-zinc-500 hover:text-zinc-900"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authMode === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-10 text-sm text-zinc-900 placeholder-zinc-650 focus:outline-none focus:border-[#D4AF37]/60"
                      placeholder="••••••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B28F27] hover:scale-[1.02] active:scale-[0.98] text-black font-semibold text-xs uppercase tracking-widest py-3.5 rounded-lg font-heading transition-all mt-4 cursor-pointer"
              >
                {authMode === 'signup' ? 'Register Master Administrator' : 'Secure Authenticate'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-zinc-300 text-center text-xs">
              {authMode === 'login' ? (
                <p className="text-zinc-600">
                  New administrator staff?{' '}
                  <button 
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className="text-[#D4AF37] font-bold underline hover:text-[#f6f1ce] cursor-pointer"
                  >
                    Register Master Admin
                  </button>
                </p>
              ) : (
                <p className="text-zinc-600">
                  Already registered?{' '}
                  <button 
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-[#D4AF37] font-bold underline hover:text-[#f6f1ce] cursor-pointer"
                  >
                    Log In Securely
                  </button>
                </p>
              )}
            </div>
          </motion.div>
        ) : (
          
          /* Authenticated Dashboard Panel */
          <div className="w-full flex flex-col lg:flex-row gap-8 items-start justify-stretch">
            
            {/* Sidebar Controls tab */}
            <div className="w-full lg:w-64 shrink-0 space-y-2">
              <div className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-3 mb-3 block">Config Management</div>
              
              <button
                onClick={() => { setActiveTab('hero'); setEditingProduct(null); setIsAddingNewProduct(false); setIsAddingTestimonial(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer ${activeTab === 'hero' ? 'bg-[#D4AF37] text-black shadow-lg font-extrabold' : 'bg-white hover:bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-300'}`}
              >
                <Sparkles className="w-4 h-4" />
                Hero & Statistics
              </button>
              
              <button
                onClick={() => { setActiveTab('products'); setEditingProduct(null); setIsAddingNewProduct(false); setIsAddingTestimonial(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer ${activeTab === 'products' ? 'bg-[#D4AF37] text-black shadow-lg font-extrabold' : 'bg-white hover:bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-300'}`}
              >
                <Truck className="w-4 h-4" />
                Products Catalog ({products.length})
              </button>

              <button
                onClick={() => { setActiveTab('contact'); setEditingProduct(null); setIsAddingNewProduct(false); setIsAddingTestimonial(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer ${activeTab === 'contact' ? 'bg-[#D4AF37] text-black shadow-lg font-extrabold' : 'bg-white hover:bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-300'}`}
              >
                <Phone className="w-4 h-4" />
                Contact & Core Meta
              </button>

              <button
                onClick={() => { setActiveTab('testimonials'); setEditingProduct(null); setIsAddingNewProduct(false); setIsAddingTestimonial(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer ${activeTab === 'testimonials' ? 'bg-[#D4AF37] text-black shadow-lg font-extrabold' : 'bg-white hover:bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-300'}`}
              >
                <FileText className="w-4 h-4" />
                Advocate Reviews
              </button>

              <div className="pt-6">
                <div className="p-4 bg-white rounded-xl border border-zinc-300 text-zinc-500 text-[10px] space-y-2">
                  <span className="font-bold text-[#D4AF37]/85 block">Sync Security Mode</span>
                  <p>All items modified here are synced live and saved inside browser native security persistence.</p>
                </div>
              </div>
            </div>

            {/* Editing Content panels dynamically */}
            <div className="flex-1 w-full bg-white rounded-2xl border border-zinc-300 p-6 sm:p-8 min-h-[500px]">
              
              {/* Success Notification popups for feedback */}
              {authSuccess && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-4 py-3.5 rounded-xl text-xs font-semibold mb-6 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    {authSuccess}
                  </span>
                  <button onClick={() => setAuthSuccess('')}>
                    <X className="w-4 h-4 opacity-50 hover:opacity-100" />
                  </button>
                </div>
              )}

              {/* TAB 1: HERO VIEW SETTING */}
              {activeTab === 'hero' && (
                <div>
                  <h3 className="serif text-xl sm:text-2xl font-bold mb-1"><span className="text-[#D4AF37]">Hero Landing Page</span> Configuration</h3>
                  <p className="text-zinc-600 text-xs mb-8">Edit the main visual taglines and numeric stats figures displayed in the greeting section.</p>

                  <form onSubmit={handleSaveGeneralInfo} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Greeting Tagline</label>
                        <input
                          type="text"
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900"
                          value={heroTagline}
                          onChange={(e) => setHeroTagline(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Primary Title Accent</label>
                        <input
                          type="text"
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900"
                          value={heroTitle}
                          onChange={(e) => setHeroTitle(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Hero Subtitle Paragraph</label>
                        <textarea
                          rows={3}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900 resize-none"
                          value={heroSubtitle}
                          onChange={(e) => setHeroSubtitle(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Completed Deliveries Stat</label>
                        <input
                          type="number"
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900"
                          value={deliveriesCount}
                          onChange={(e) => setDeliveriesCount(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Active Clients Stat</label>
                        <input
                          type="number"
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900"
                          value={clientsCount}
                          onChange={(e) => setClientsCount(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Product Categories count</label>
                        <input
                          type="number"
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900"
                          value={categoriesCount}
                          onChange={(e) => setCategoriesCount(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Professional Support Schedule</label>
                        <input
                          type="text"
                          className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm text-zinc-900"
                          placeholder="e.g. 24/7 or Mon - Sat"
                          value={supportAvailability}
                          onChange={(e) => setSupportAvailability(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#b5922c] active:scale-95 text-black text-xs font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save JKB Hero Configuration
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 2: PRODUCTS MANAGER CATALOG */}
              {activeTab === 'products' && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-300">
                    <div>
                      <h3 className="serif text-xl sm:text-2xl font-bold mb-1"><span className="text-[#D4AF37]">Products Directory</span> Management</h3>
                      <p className="text-zinc-600 text-xs">Add, update prices, change descriptions, units and delete building materials.</p>
                    </div>
                    
                    {!isAddingNewProduct && !editingProduct && (
                      <button
                        onClick={handleAddNewProductClick}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#b5922c] text-black text-xs font-bold uppercase tracking-wider rounded-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      >
                        <PlusCircle className="w-4 h-4" />
                        Add New Material
                      </button>
                    )}
                  </div>

                  {/* Dynamic Product Adding / Editing Sub-forms */}
                  {isAddingNewProduct && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-white p-6 rounded-xl border border-[#D4AF37]/20 mb-8 space-y-6"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-zinc-200">
                        <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">New Product Application Segment</span>
                        <button onClick={() => setIsAddingNewProduct(false)} className="text-zinc-600 hover:text-zinc-900">
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <form onSubmit={handleSaveNewProduct} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Material Designation Name</label>
                            <input
                              type="text"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newProduct.name}
                              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                              placeholder="e.g. Sharp Sand (30 Ton Tipper)"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Category Segment</label>
                            <select
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newProduct.category}
                              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                            >
                              <option value="sand_granite">Sand & Granite Aggregates</option>
                              <option value="blocks">Concrete Blocks Yard</option>
                              <option value="timber">Timber & Planks Lumbering</option>
                              <option value="cement">Cement Bags</option>
                              <option value="general">Others / Steel Rebars</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Price (₦ - Naira integer only)</label>
                            <input
                              type="number"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 font-mono"
                              value={newProduct.price}
                              onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                              placeholder="e.g. 150000"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Supply Unit specification</label>
                            <input
                              type="text"
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newProduct.unit}
                              onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                              placeholder="e.g. per 20-Ton Tipper"
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Representative Image Link URL</label>
                            <input
                              type="text"
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newProduct.image}
                              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Executive brief summary</label>
                            <textarea
                              rows={2}
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 resize-none"
                              value={newProduct.description}
                              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                              placeholder="Brief summary displayed under material title on product index..."
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Extended features statement</label>
                            <textarea
                              rows={2}
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 resize-none"
                              value={newProduct.subDescription}
                              onChange={(e) => setNewProduct({ ...newProduct, subDescription: e.target.value })}
                              placeholder="Longer instructions, physical benefits or delivery particulars..."
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end pt-4">
                          <button
                            type="button"
                            onClick={() => setIsAddingNewProduct(false)}
                            className="px-5 py-2.5 border border-zinc-200 font-bold hover:bg-zinc-100 rounded-lg text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="bg-[#D4AF37] hover:bg-[#b5922c] text-black font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg text-xs"
                          >
                            Save Material Output
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {editingProduct && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-white p-6 rounded-xl border border-[#D4AF37]/25 mb-8 space-y-6"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-zinc-200">
                        <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Modify product specifications: {editingProduct.name}</span>
                        <button onClick={() => setEditingProduct(null)} className="text-zinc-600 hover:text-zinc-900">
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <form onSubmit={handleSaveProductEdit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Material Designation Name</label>
                            <input
                              type="text"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={editingProduct.name}
                              onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Category Segment</label>
                            <select
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={editingProduct.category}
                              onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as any })}
                            >
                              <option value="sand_granite">Sand & Granite Aggregates</option>
                              <option value="blocks">Concrete Blocks Yard</option>
                              <option value="timber">Timber & Planks Lumbering</option>
                              <option value="cement">Cement Bags</option>
                              <option value="general">Others / Steel Rebars</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Price (₦ - Naira integer only)</label>
                            <input
                              type="number"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 font-mono"
                              value={editingProduct.price}
                              onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Supply Unit specification</label>
                            <input
                              type="text"
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={editingProduct.unit}
                              onChange={(e) => setEditingProduct({ ...editingProduct, unit: e.target.value })}
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Representative Image Link URL</label>
                            <input
                              type="text"
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 animate-pulse"
                              value={editingProduct.image}
                              onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Executive brief summary</label>
                            <textarea
                              rows={2}
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 resize-none"
                              value={editingProduct.description}
                              onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Extended features statement</label>
                            <textarea
                              rows={2}
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 resize-none"
                              value={editingProduct.subDescription}
                              onChange={(e) => setEditingProduct({ ...editingProduct, subDescription: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end pt-4">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(null)}
                            className="px-5 py-2.5 border border-zinc-200 font-bold hover:bg-zinc-100 rounded-lg text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="bg-[#D4AF37] hover:bg-[#b5922c] text-black font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg text-xs"
                          >
                            Apply Modifications
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* Active Products list with grid details */}
                  <div className="space-y-4">
                    {products.map((p) => (
                      <div 
                        key={p.id}
                        className="bg-white border border-zinc-300 hover:border-zinc-200 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 transition-all"
                      >
                        <div className="flex items-center gap-4 w-full md:w-auto">
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-lg object-cover border border-zinc-200"
                          />
                          <div>
                            <span className="text-[10px] text-[#D4AF37] uppercase tracking-wider font-extrabold">{p.category.replace('_', ' • ')}</span>
                            <h4 className="text-zinc-900 font-bold text-sm tracking-wide">{p.name}</h4>
                            <p className="text-zinc-550 text-xs mt-0.5 line-clamp-1">{p.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t md:border-t-0 border-zinc-300 pt-3 md:pt-0">
                          <div>
                            <span className="text-zinc-500 text-[9px] uppercase tracking-wider block text-left md:text-right">Price Value</span>
                            <span className="text-[#D4AF37] text-sm font-mono font-bold">₦{p.price.toLocaleString()}</span>
                            <span className="text-zinc-550 text-[10px] block text-left md:text-right opacity-80">{p.unit}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleStartEditProduct(p)}
                              className="p-2 border border-zinc-200 rounded-lg text-zinc-600 hover:text-[#D4AF37] hover:border-[#D4AF37]/35 transition-all cursor-pointer"
                              title="Edit product parameters"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 border border-zinc-200 rounded-lg text-rose-450 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all cursor-pointer"
                              title="Remove completely"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* TAB 3: CONTACT INFORMATION & CORE METAS */}
              {activeTab === 'contact' && (
                <div>
                  <h3 className="serif text-xl sm:text-2xl font-bold mb-1"><span className="text-[#D4AF37]">Depot Location & Lines</span> Set-up</h3>
                  <p className="text-zinc-600 text-xs mb-8">Edit active contact channels, email vectors and physical compound location details.</p>

                  <form onSubmit={handleSaveGeneralInfo} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Primary Hotline (WhatsApp enabled)</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3.5 w-4 h-4 text-[#D4AF37]" />
                          <input
                            type="text"
                            required
                            className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900"
                            value={phone1}
                            onChange={(e) => setPhone1(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Backup Hotline</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                          <input
                            type="text"
                            className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900"
                            value={phone2}
                            onChange={(e) => setPhone2(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Customer support email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3.5 w-4 h-4 text-[#D4AF37]" />
                          <input
                            type="email"
                            required
                            className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900"
                            value={companyEmail}
                            onChange={(e) => setCompanyEmail(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Depot Office Hours Schedule</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                          <input
                            type="text"
                            required
                            className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900"
                            value={hours}
                            onChange={(e) => setHours(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <label className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest pl-1">Depot physical address</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                          <input
                            type="text"
                            required
                            className="w-full bg-white border border-zinc-200 rounded-lg py-3 pl-10 pr-4 text-sm text-zinc-900"
                            value={companyAddress}
                            onChange={(e) => setCompanyAddress(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#b5922c] active:scale-95 text-black text-xs font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save contact Coordinates
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 4: ADVOCATE TESTIMONIAL REVIEWS */}
              {activeTab === 'testimonials' && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-300">
                    <div>
                      <h3 className="serif text-xl sm:text-2xl font-bold mb-1"><span className="text-[#D4AF37]">Developer Reviews</span> Ledger</h3>
                      <p className="text-zinc-600 text-xs">Manage professional ratings, structural testimonial records and corporate company signatures.</p>
                    </div>

                    {!isAddingTestimonial && (
                      <button
                        onClick={() => setIsAddingTestimonial(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider rounded-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        Add Testimonial
                      </button>
                    )}
                  </div>

                  {isAddingTestimonial && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-white p-6 rounded-xl border border-[#D4AF37]/20 mb-8 space-y-4"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-zinc-850">
                        <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Add Client testimonial review</span>
                        <button onClick={() => setIsAddingTestimonial(false)} className="text-zinc-600 hover:text-zinc-900">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <form onSubmit={handleAddNewTestimonial} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Author full name</label>
                            <input
                              type="text"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newTestimonial.name}
                              onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                              placeholder="e.g. Engr. Kola Adesina"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Role design designation</label>
                            <input
                              type="text"
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newTestimonial.role}
                              onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
                              placeholder="e.g. Lead Site Supervisor"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Company context / firm</label>
                            <input
                              type="text"
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900"
                              value={newTestimonial.company}
                              onChange={(e) => setNewTestimonial({ ...newTestimonial, company: e.target.value })}
                              placeholder="e.g. Lagos City Estates"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Rating star count (1-5)</label>
                            <input
                              type="number"
                              min={1}
                              max={5}
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 font-mono"
                              value={newTestimonial.rating}
                              onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: Number(e.target.value) })}
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-zinc-600 text-[10px] uppercase font-semibold">Advocate feedback quote</label>
                            <textarea
                              rows={3}
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 resize-none"
                              value={newTestimonial.text}
                              onChange={(e) => setNewTestimonial({ ...newTestimonial, text: e.target.value })}
                              placeholder="Write structural review recommendation..."
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end pt-3">
                          <button
                            type="button"
                            onClick={() => setIsAddingTestimonial(false)}
                            className="px-4 py-2 border border-zinc-805 text-zinc-600 hover:text-zinc-900 rounded-lg text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#D4AF37] text-black font-bold uppercase rounded-lg text-xs"
                          >
                            Upload review testimonial
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* Registered Testimonials ledger list */}
                  <div className="space-y-4">
                    {testimonials.map((t) => (
                      <div 
                        key={t.id}
                        className="bg-white p-4 border border-zinc-300 rounded-xl flex items-start justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div>
                            <span className="font-bold text-zinc-900 text-sm">{t.name}</span>
                            <span className="text-zinc-550 text-xs block">{t.role} {t.company && `at ${t.company}`}</span>
                          </div>

                          <p className="italic text-zinc-600 text-xs leading-relaxed max-w-2xl">
                            "{t.text}"
                          </p>

                          {/* Render visual rating stars */}
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <svg 
                                key={idx} 
                                className={`w-3.5 h-3.5 ${idx < t.rating ? 'text-[#D4AF37]' : 'text-zinc-800'}`} 
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="p-2 border border-zinc-805 rounded-xl text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all cursor-pointer shrink-0"
                          title="Delete review recommendation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
