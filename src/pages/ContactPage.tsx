import React, { useState } from 'react';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ShoppingBag,
  Handshake,
  MessageSquare,
  ChevronDown
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    enquiryType: 'Customer Support',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required.';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid Email Address is required.';
    if (!formData.phone.trim()) errs.phone = 'Phone Number is required.';
    if (!formData.subject.trim()) errs.subject = 'Subject is required.';
    if (!formData.message.trim() || formData.message.length < 15) {
      errs.message = 'Message must be at least 15 characters long.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setTicketNumber(`RK-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        enquiryType: 'Customer Support',
        subject: '',
        message: ''
      });
      setSubmitted(false);
    }, 6000);
  };

  const faqs = [
    {
      q: 'How does RK Beauty guarantee product authenticity?',
      a: 'We maintain direct distribution agreements with brand owners and certified laboratories. Every single SKU features verifiable manufacturer batch codes and tamper-evident holographic seals.'
    },
    {
      q: 'What is your complimentary express delivery policy?',
      a: 'All orders over $150 automatically qualify for Complimentary White-Glove Express Delivery. Orders are dispatched in climate-controlled temperature packaging within 24 hours.'
    },
    {
      q: 'How does your 30-day return policy work?',
      a: 'Every parcel includes a prepaid return shipping label. Unopened items or gently tested cosmetics with original packaging can be returned within 30 days for a full refund.'
    },
    {
      q: 'Can licensed salon professionals access wholesale volume pricing?',
      a: 'Yes. Licensed cosmetologists, hair stylists, and salon owners can register for our RK Salon Pro portal to access backbar 1000ml sizes and professional master discounts.'
    },
    {
      q: 'How do I obtain custom shade-matching or skincare advice?',
      a: 'Our certified beauty concierge is available 24/7 via the live chat trigger, email, or direct telephone. You can also upload a clear daylight photo for biometric tone guidance.'
    }
  ];

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* ========================================================
          SECTION 1: CONTACT HERO BANNER
          ======================================================== */}
      <section className="relative py-24 sm:py-32 bg-charcoal text-white overflow-hidden text-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop"
            alt="Customer Advisory"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-6">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
             • Client Concierge & Advisory
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            How May We Assist Your <br />
            <span className="italic font-normal bg-gradient-to-r from-rose to-gold bg-clip-text text-transparent">
              Beauty Journey?
            </span>
          </h1>
          <p className="text-sm sm:text-base text-nude/80 max-w-2xl mx-auto leading-relaxed font-light">
            Our international beauty concierge, master colorists, and client support specialists are available around the clock to provide bespoke guidance.
          </p>
        </div>
      </section>

      {/* Main Grid for Contact Info & Form */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ========================================================
              SECTION 2: COMPANY CONTACT INFORMATION
              ======================================================== */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                • Global Headquarters
              </span>
              <h2 className="font-serif text-3xl font-bold text-charcoal">
                Direct Contact Information
              </h2>
              <p className="text-xs text-gray-500 leading-relaxed">
                Connect with our international headquarters or speak directly with our specialized department directors.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-white rounded-2xl border border-rose/20 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-charcoal">Corporate Headquarters</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    RK Luxury Tower, 742 Fifth Avenue, 18th Floor<br />
                    New York, NY 10019, United States
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-rose/20 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-charcoal">Direct Telephone Assistance</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Toll-Free Client Advisory: <strong>+1 (800) 555-RK-LUXE</strong><br />
                    International Salon Concierge: <strong>+1 (212) 555-0198</strong>
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-rose/20 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-charcoal">Electronic Communications</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Client Concierge: concierge@rkbeauty.luxury<br />
                    Brand Partnerships: partnerships@rkbeauty.luxury
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-rose/20 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-charcoal">Operating Hours</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Client Concierge Desk: 24 Hours / 7 Days a Week<br />
                    Fulfillment & Distribution Bays: Monday – Saturday
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================
              SECTION 3: CONTACT FORM
              ======================================================== */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-rose/25 shadow-luxury space-y-6">
            <div>
              <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                • Secure Direct Dispatch
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                Send an Official Inquiry
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Please complete the form below. A senior beauty advisor will reply within 4 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-start gap-4 text-emerald-800">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-serif text-base font-bold text-emerald-900">
                    Inquiry Received with Distinction
                  </h4>
                  <p className="text-xs leading-relaxed">
                    Thank you, {formData.fullName || 'Valued Client'}. Your inquiry regarding "{formData.subject || formData.enquiryType}" has been logged with ticket reference #RK-{Math.floor(100000 + Math.random() * 900000)}. Our advisory team will respond shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Rupa singh"
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none transition-colors ${
                        errors.fullName ? 'border-red-500 bg-red-50/20' : 'border-rose/30 focus:border-burgundy'
                      }`}
                    />
                    {errors.fullName && <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rkvertex22@gmail.com"
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500 bg-red-50/20' : 'border-rose/30 focus:border-burgundy'
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9153832633"
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500 bg-red-50/20' : 'border-rose/30 focus:border-burgundy'
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Enquiry Type */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                      Enquiry Type *
                    </label>
                    <select
                      value={formData.enquiryType}
                      onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-rose/30 text-xs focus:outline-none focus:border-burgundy bg-white"
                    >
                      <option value="Customer Support">Customer Support</option>
                      <option value="Shopping Assistance">Shopping Assistance</option>
                      <option value="Product Enquiries">Product Enquiries</option>
                      <option value="Business Partnership">Business Partnership Enquiries</option>
                      <option value="Salon Professional Account">Salon Professional Account</option>
                    </select>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Brief summary of your inquiry..."
                    className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none transition-colors ${
                      errors.subject ? 'border-red-500 bg-red-50/20' : 'border-rose/30 focus:border-burgundy'
                    }`}
                  />
                  {errors.subject && <p className="text-[11px] text-red-500 mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                    Message Details *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details regarding your order, desired shade, or partnership request..."
                    className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none transition-colors ${
                      errors.message ? 'border-red-500 bg-red-50/20' : 'border-rose/30 focus:border-burgundy'
                    }`}
                  />
                  {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-burgundy hover:bg-burgundy-dark text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Official Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================
          SECTIONS 4 - 7: FOUR SPECIALIZED ADVISORY PILLARS
          ======================================================== */}
      <section className="py-20 bg-blush/30 border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
              • Specialized Desks
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Dedicated Advisory Departments
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Every query is directed to trained specialists with certified domain expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Section 4: Customer Support */}
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal">Customer Support</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Assistance with active shipments, order modifications, address changes, and express delivery status.
              </p>
              <p className="text-[11px] text-burgundy font-semibold">support@rkbeauty.luxury</p>
            </div>

            {/* Section 5: Shopping Assistance */}
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal">Shopping Assistance</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Personalized foundation shade matching, perfume discovery wardrobes, and luxury gift consultations.
              </p>
              <p className="text-[11px] text-burgundy font-semibold">concierge@rkbeauty.luxury</p>
            </div>

            {/* Section 6: Product Enquiries */}
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal">Product Enquiries</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Detailed ingredient disclosures, allergen screenings, batch code confirmations, and dermatological guidelines.
              </p>
              <p className="text-[11px] text-burgundy font-semibold">laboratory@rkbeauty.luxury</p>
            </div>

            {/* Section 7: Business Partnership Enquiries */}
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center">
                <Handshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal">Partnership Enquiries</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Brand onboarding applications, salon distribution contracts, and luxury hotel spa wholesale amenities.
              </p>
              <p className="text-[11px] text-burgundy font-semibold">partnerships@rkbeauty.luxury</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: FREQUENTLY ASKED QUESTIONS
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            • Immediate Clarity
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Answers to frequent inquiries regarding authentication, shipping protocols, and returns.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-rose/20 overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base font-bold text-charcoal hover:text-burgundy transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold-dark transition-transform duration-300 shrink-0 ${
                    openFaqIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === idx && (
                <div className="px-5 pb-5 text-xs text-gray-600 leading-relaxed border-t border-rose/10 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 9: SOCIAL MEDIA CONNECTIONS
          ======================================================== */}
      <section className="py-16 bg-white border-y border-rose/15 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
            • Digital Salon & Community
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Connect With Our Global Community
          </h2>
          <p className="text-xs text-gray-500 max-w-lg mx-auto">
            Follow our daily backstage beauty tutorials, masterclass schedules, and editorial fragrance unboxings across our verified channels.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            {[
              {
                label: 'Instagram',
                path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
              },
              {
                label: 'Facebook',
                path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
              },
              {
                label: 'X (Twitter)',
                path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
              },
              {
                label: 'YouTube',
                path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
              }
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-2 px-4 py-2.5 bg-ivory hover:bg-rose/10 border border-rose/20 rounded-xl text-charcoal hover:text-burgundy transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current text-burgundy" viewBox="0 0 24 24">
                  <path d={s.path} />
                </svg>
                <span className="text-xs font-semibold">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 10: LOCATION AND MAP SECTION
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
            • Flagship Presence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Flagship Atelier & International Showroom
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Situated in the architectural heart of Manhattan’s luxury shopping corridor, our flagship atelier houses our master scent archive, private VIP client consultation suites, and professional styling academy.
            </p>
            <div className="p-4 bg-white rounded-xl border border-rose/20 space-y-1 text-xs">
              <p className="font-bold text-charcoal">Visiting Address:</p>
              <p className="text-gray-500">742 Fifth Avenue, Floors 18 & 19, New York, NY 10019</p>
              <p className="text-gold-dark font-medium pt-1">Private appointments available upon concierge request.</p>
            </div>
          </div>

          {/* Styled Map Representation */}
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-rose/25 relative bg-charcoal text-white flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1000&auto=format&fit=crop"
              alt="Manhattan Fifth Avenue"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur text-charcoal rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="font-serif text-sm font-bold text-burgundy">RK Beauty Fifth Avenue Flagship</p>
                <p className="text-[11px] text-gray-500">40.7629° N, 73.9744° W • Manhattan, New York</p>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded">
                Open for Advisory
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
