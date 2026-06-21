import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Send, HelpCircle, FileCheck, PhoneCall } from 'lucide-react';
import { QuoteFormData } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMaterial?: string;
}

export default function QuoteModal({ isOpen, onClose, initialMaterial = '' }: QuoteModalProps) {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    phone: '',
    email: '',
    material: initialMaterial,
    quantity: '',
    deliveryLocation: '',
    projectType: 'Residential Development',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const materialsList = [
    'Sharp Sand (Tipper Truck Cargo)',
    'Filling Sand (Compaction Earth)',
    'Granite Stone (3/4 Inch aggregate)',
    'Granite Stone (1/2 Inch aggregate)',
    'Itara Timber Planks (2x4x12)',
    'Afara Timber Planks (2x3x12)',
    'Teak Timber Planks (2x6x12)',
    '9-Inch Hollow Concrete Blocks',
    '6-Inch Hollow Concrete Blocks',
    '9-Inch Solid Concrete Blocks',
    'Dangote Cement (50kg Bulk/Retail)',
    'BUA Cement (50kg Bulk/Retail)',
    'High-Tensile Steel Rebar Rods',
    'Other/General Building Materials'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick Form Validation
    if (!formData.fullName || !formData.phone || !formData.deliveryLocation) {
      alert("Please fill in the required fields (Full Name, Phone Number, and Delivery Location) so we can compute delivery logistical costs.");
      return;
    }

    setIsSubmitting(true);

    // Format WhatsApp message
    const waMessage = `Hello JKB NUEL ENTERPRISES,

I would like to request an official business quote:

📋 CUSTOMER DETAILS
• Name: ${formData.fullName}
• Phone: ${formData.phone}
• Email: ${formData.email || 'N/A'}

🧱 MATERIAL INQUIRY
• Material Needed: ${formData.material || 'General Supply'}
• Quantity: ${formData.quantity || 'Not Specified'}
• Project Type: ${formData.projectType}

🚚 LOGISTICS & DELIVERY
• Destination Location: ${formData.deliveryLocation}

✉️ MESSAGE / SPECIAL INSTRUCTIONS:
"${formData.message || 'Kindly contact me with rates.'}"

Please compile standard volume rates and dispatch coordinates and contact me regarding this request.`;

    const encodedText = encodeURIComponent(waMessage);
    
    setTimeout(() => {
      setIsSubmitting(false);
      // Open WhatsApp chat directly
      window.open(`https://wa.me/2347083486046?text=${encodedText}`, '_blank');
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
        >
          {/* Backdrop Click */}
          <div className="absolute inset-0 cursor-default" onClick={onClose} />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-2xl bg-white border border-[#D4AF37]/20 rounded-xl shadow-[0_10px_40px_rgba(212,175,55,0.1)] overflow-hidden z-20 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Visual Gold Frame Accent Top */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#B28F27] via-[#D4AF37] to-[#F6F1CE]" />

            {/* Header */}
            <div className="p-6 border-b border-zinc-200/60 flex items-center justify-between bg-zinc-100/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center text-[#D4AF37]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-zinc-900 font-heading font-extrabold text-lg tracking-wider uppercase">
                    Request an Official <span className="text-[#D4AF37]">Quote</span>
                  </h3>
                  <p className="text-[10px] text-zinc-600 font-sans tracking-tight uppercase">
                    Complimentary cost estimate dispatched within 2 hours
                  </p>
                </div>
              </div>
              <button
                id="quote-modal-close"
                onClick={onClose}
                className="text-zinc-600 hover:text-zinc-900 bg-zinc-200/40 hover:bg-zinc-200 p-2 rounded-full transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form id="quote-estimation-form" onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Kolawole Ibrahim"
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/70 rounded-lg py-3 px-4 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0708 348 6046"
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/70 rounded-lg py-3 px-4 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors"
                  />
                </div>

                {/* Email (Optional) */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-zinc-600">
                    Email Address <span className="text-zinc-600">(Optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. buyer@domain.com"
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/30 rounded-lg py-3 px-4 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 transition-colors"
                  />
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label htmlFor="projectType" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                    Project Classification
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/75 rounded-lg py-3 px-4 text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors cursor-pointer"
                  >
                    <option value="Residential Development">Residential Mansion/Duplex</option>
                    <option value="Commercial Infrastructure">Commercial Office Block</option>
                    <option value="Civil Earthworks / Road Build">Civil Excavation / Road Bed</option>
                    <option value="Plaza / Shopping Mall">Plaza / Complex Building</option>
                    <option value="Small Renovation / Fence Build">Fencing / Minor Renovations</option>
                  </select>
                </div>

                {/* Material Needed */}
                <div className="space-y-2">
                  <label htmlFor="material" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                    Select Material
                  </label>
                  <select
                    id="material"
                    name="material"
                    value={formData.material || ''}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/75 rounded-lg py-3 px-4 text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors cursor-pointer"
                  >
                    <option value="">-- Choose Building Material --</option>
                    {materialsList.map(mat => (
                      <option key={mat} value={mat}>{mat}</option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <label htmlFor="quantity" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                    Required Quantity
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="text"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. Two 20-ton Trucks, 250 bags"
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/70 rounded-lg py-3 px-4 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors"
                  />
                </div>
              </div>

              {/* Delivery Location */}
              <div className="space-y-2">
                <label htmlFor="deliveryLocation" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                  Exact Delivery Coordinates & Location <span className="text-red-500">*</span>
                </label>
                <input
                  id="deliveryLocation"
                  name="deliveryLocation"
                  type="text"
                  required
                  value={formData.deliveryLocation}
                  onChange={handleChange}
                  placeholder="e.g. Plot 12, Oke Osho Extension behind JKB depot, Epe, Lagos"
                  className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/70 rounded-lg py-3 px-4 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors"
                />
              </div>

              {/* Detailed Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-[11px] font-heading font-bold uppercase tracking-widest text-[#D4AF37]">
                  Special Requirements or Site Access Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="e.g. Tipper truck should arrive before 9 AM due to narrow community lane, blocks must be 9-inch load hollow."
                  className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/70 rounded-lg py-3 px-4 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/45 transition-colors resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4 border-t border-zinc-200/60 bg-zinc-100/20 -mx-6 -mb-6 p-6">
                <button
                  id="quote-modal-cancel"
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-1/3 py-3 border border-zinc-200 hover:border-zinc-700 hover:text-zinc-900 rounded-lg text-xs font-heading font-bold uppercase tracking-widest text-zinc-600 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="quote-modal-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-2/3 py-3 bg-[#D4AF37] hover:bg-[#B28F27] text-black rounded-lg text-xs font-heading font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-[0_4px_15px_rgba(212,175,55,0.25)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.4)] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      Redirecting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Dispatch to WhatsApp
                    </>
                  )}
                </button>
              </div>

            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
