import React, { useState } from 'react';
import { Copy, Check, Send, Mail, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO, StatusPingDot, TiltSpotlightCard } from './MotionPrimitives';

interface ContactSectionProps {
  theme?: 'dark' | 'light';
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/2349039656267';
// Replace with your Instagram profile URL (e.g. 'https://instagram.com/yourhandle')
const INSTAGRAM_URL = 'https://instagram.com/';

export const ContactSection: React.FC<ContactSectionProps> = ({ theme = 'light' }) => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const isLight = theme === 'light';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const buildWhatsAppUrl = () => {
    const text = [
      `Hi Martins,`,
      '',
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      `Message:`,
      formData.message.trim(),
    ].join('\n');
    return `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setFormError('Please enter your name before sending.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setFormError('Please include a brief message.');
      return;
    }

    setFormError(null);
    const whatsappUrl = buildWhatsAppUrl();
    setSubmittedUrl(whatsappUrl);

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setFormSubmitted(true);
  };

  const socialLinks = [
    { label: 'LinkedIn', href: PORTFOLIO_DATA.personal.linkedin },
    { label: 'Behance', href: 'https://www.behance.net/martinsotuya' },
    { label: 'Instagram', href: INSTAGRAM_URL }
  ];

  return (
    <section
      id="contact"
      className={`py-20 md:py-28 border-t transition-colors duration-200 ${
        isLight ? 'border-zinc-200/80 bg-[#fafaf9]' : 'border-zinc-800/80 bg-[#08080a]'
      }`}
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Merged Availability, Primary CTAs, Direct Email & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 space-y-6"
          >
            <div
              className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              <span>05</span>
              <span>/</span>
              <span>Get In Touch</span>
            </div>

            {/* Availability Badge with animated StatusPingDot */}
            <div
              className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs font-medium border ${
                isLight
                  ? 'bg-emerald-50/90 border-emerald-200/90 text-emerald-800'
                  : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
              }`}
            >
              <StatusPingDot />
              <span>Currently open to collaborations</span>
            </div>

            <h2
              className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-[1.08] ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              Let’s create something exceptional together.
            </h2>

            <p
              className={`text-sm sm:text-base font-light leading-relaxed ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              Hiring a Product Designer, shaping a 0-to-1 product, or untangling a complex workflow? Let’s talk.
            </p>

            {/* Primary Action Buttons: Book a Call + Email Me */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.a
                href={PORTFOLIO_DATA.personal.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-sm sm:text-[15px] transition-colors shadow-sm whitespace-nowrap ${
                  isLight
                    ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15'
                    : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
                }`}
              >
                <span>Book a Call</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-medium text-sm sm:text-[15px] border transition-colors whitespace-nowrap ${
                  isLight
                    ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] text-[#1d1407] hover:text-[#140d04]'
                    : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24] text-[#fdf4e2] hover:text-[#fffaf0]'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
              </motion.a>
            </div>

            {/* Compact 1-Click Copy Email Row */}
            <div
              className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border text-xs font-mono max-w-full ${
                isLight
                  ? 'bg-white border-zinc-200/90 text-zinc-600'
                  : 'bg-zinc-900/50 border-zinc-800/80 text-zinc-400'
              }`}
            >
              <span className="truncate">{PORTFOLIO_DATA.personal.email}</span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleCopyEmail}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-4 py-2 rounded-lg border text-xs font-sans font-medium transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                  isLight
                    ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                    : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                }`}
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Social Links */}
            <div
              className={`pt-3 border-t flex flex-wrap items-center gap-x-5 gap-y-1 ${
                isLight ? 'border-zinc-200/80' : 'border-zinc-800/80'
              }`}
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className={`group inline-flex items-center gap-1 min-h-[44px] px-1 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form with cursor spotlight */}
          <div className="lg:col-span-7">
            <TiltSpotlightCard
              theme={theme}
              delay={0.08}
              enableTilt={false}
              hoverLift={-2}
              className={`p-6 sm:p-8 rounded-3xl border overflow-hidden ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-sm'
                  : 'bg-zinc-900/40 border-zinc-800'
              }`}
            >
              <h3
                className={`text-lg font-bold font-display mb-1.5 ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
              >
                Send a Message
              </h3>
              <p className={`text-xs mb-6 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Share a quick overview of your project or role and I’ll respond promptly.
              </p>

              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className={`p-6 rounded-2xl border text-center space-y-3 ${
                      isLight
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center border ${
                        isLight
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      }`}
                    >
                      <Check className="w-6 h-6" />
                    </div>
                    <h4
                      className={`text-base font-bold font-display ${
                        isLight ? 'text-emerald-950' : 'text-white'
                      }`}
                    >
                      Redirecting to WhatsApp…
                    </h4>
                    <p className="text-xs leading-relaxed max-w-sm mx-auto">
                      Your details are ready to send directly to Martins on WhatsApp. If WhatsApp didn’t open automatically, click below.
                    </p>
                    <div className="pt-2 flex flex-col items-center gap-3">
                      <motion.a
                        href={submittedUrl || buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-sm whitespace-nowrap ${
                          isLight
                            ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2]'
                            : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105]'
                        }`}
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setSubmittedUrl('');
                          setFormError(null);
                          setFormData({
                            name: '',
                            email: '',
                            message: ''
                          });
                        }}
                        className="text-xs font-mono underline inline-block cursor-pointer font-medium"
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="space-y-4 text-xs font-sans"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className={`block font-mono text-[11px] mb-1.5 uppercase tracking-wider ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Tunde Adeyemi"
                        value={formData.name}
                        onChange={(e) => {
                          if (formError) setFormError(null);
                          setFormData({ ...formData, name: e.target.value });
                        }}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border transition-colors ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-amber-600/70'
                            : 'bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-400/70'
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className={`block font-mono text-[11px] mb-1.5 uppercase tracking-wider ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        Your Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="e.g. tunde@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          if (formError) setFormError(null);
                          setFormData({ ...formData, email: e.target.value });
                        }}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border transition-colors ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-amber-600/70'
                            : 'bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-400/70'
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className={`block font-mono text-[11px] mb-1.5 uppercase tracking-wider ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        Brief Message or Scope
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        placeholder="Tell me a bit about what you're building, the timeline, or what you're looking for in a designer..."
                        value={formData.message}
                        onChange={(e) => {
                          if (formError) setFormError(null);
                          setFormData({ ...formData, message: e.target.value });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border transition-colors resize-none ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-amber-600/70'
                            : 'bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-400/70'
                        }`}
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className={`text-xs font-medium px-3.5 py-2 rounded-xl border ${
                          isLight
                            ? 'bg-red-50 border-red-200 text-red-700'
                            : 'bg-red-950/40 border-red-800/60 text-red-300'
                        }`}
                      >
                        {formError}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className={`w-full py-4 px-6 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2.5 cursor-pointer shadow-sm whitespace-nowrap ${
                        isLight
                          ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15'
                          : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
                      }`}
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>Send Message to Martins</span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </TiltSpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
