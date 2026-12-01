import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { CONTACT_SERVICE_OPTIONS } from '../data/taarruniData';

/**
 * Floating Quick Contact slide-out drawer, WhatsApp action button, and Scroll-to-Top button
 * adapted cleanly from taarruni.com's interactive utility controls.
 */
export default function QuickContactWidget() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(CONTACT_SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!message.trim() || message.trim().length < 4) {
      setError('Please enter your project details.');
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <>
      {/* Floating Right Action Stack (WhatsApp, Quick Contact Trigger, Scroll Top) */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              key="scroll-top"
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="w-11 h-11 rounded-full bg-white text-[#181C1F] border border-[#181C1F]/15 shadow-lg hover:bg-[#181C1F] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href="https://api.whatsapp.com/send?phone=919880477344&text=Yes%20I%20am%20Interested"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Taarruni on WhatsApp"
          title="WhatsApp: +91 98804 77344"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1fb658] transition-transform hover:scale-105 flex items-center justify-center"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => {
            setDrawerOpen((prev) => !prev);
            setSent(false);
          }}
          aria-expanded={drawerOpen}
          className="inline-flex items-center gap-2 h-11 px-4 sm:px-5 rounded-full bg-[#C4382B] hover:bg-[#9f2a20] text-white text-xs sm:text-sm font-medium shadow-lg transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Quick Contact</span>
        </button>
      </div>

      {/* Slide-Out Quick Contact Panel */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.aside
            key="quick-contact-panel"
            role="dialog"
            aria-modal="false"
            aria-label="Quick Contact Form"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, y: 20, scale: 0.96, transition: { duration: 0.18 } }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm bg-white text-[#181C1F] rounded-2xl border border-[#181C1F]/15 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#181C1F] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-white/65">
                  Taarruni Design Solutions
                </p>
                <p className="font-display text-base font-medium">Share Your Contact Detail</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Quick Contact"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              {sent ? (
                <div className="py-4 space-y-3 text-center">
                  <CheckCircle2 className="w-9 h-9 text-[#1E6B52] mx-auto" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-[#181C1F]">
                    Inquiry Recorded
                  </p>
                  <p className="text-xs text-[#181C1F]/70 leading-relaxed">
                    Thank you! Our Bangalore team will reach out shortly regarding{' '}
                    <span className="font-medium text-[#181C1F]">{service}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-4 py-2 rounded-full bg-[#1E6B52] text-white text-xs font-medium cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name *"
                    aria-label="Your Name"
                    className="w-full h-10 px-3.5 rounded-lg border border-[#181C1F]/15 text-sm focus:outline-none focus:border-[#1E6B52]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email *"
                    aria-label="Your Email"
                    className="w-full h-10 px-3.5 rounded-lg border border-[#181C1F]/15 text-sm focus:outline-none focus:border-[#1E6B52]"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone *"
                    aria-label="Your Phone"
                    className="w-full h-10 px-3.5 rounded-lg border border-[#181C1F]/15 text-sm focus:outline-none focus:border-[#1E6B52]"
                  />
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-label="Service Interest"
                    className="w-full h-10 px-3 rounded-lg border border-[#181C1F]/15 text-sm bg-white focus:outline-none focus:border-[#1E6B52]"
                  >
                    {CONTACT_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Brief project details *"
                    aria-label="Project Message"
                    className="w-full p-3 rounded-lg border border-[#181C1F]/15 text-sm resize-none focus:outline-none focus:border-[#1E6B52]"
                  />

                  {error && <p className="text-xs text-[#C4382B] font-medium">{error}</p>}

                  <button
                    type="submit"
                    className="w-full h-10 rounded-full bg-[#1E6B52] hover:bg-[#154f3c] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Submit Quick Inquiry
                  </button>
                </form>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
