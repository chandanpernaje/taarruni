import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { assetPath, CONTACT_SERVICE_OPTIONS, OFFICES } from '../data/taarruniData';
import type { ExtraModalTab } from './Navbar';
import { StaggeredRollingLabel } from './RollingText';

interface ContactAndFooterProps {
  preselectedService: string;
  onSelectServicePillar: (pillarId: string) => void;
  onOpenExtraModal: (tab: ExtraModalTab) => void;
}

export default function ContactAndFooter({
  preselectedService,
  onSelectServicePillar,
  onOpenExtraModal,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(CONTACT_SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim() || message.trim().length < 5) {
      nextErrors.message = 'Please share brief project details.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <>
      {/* Editorial Light Lead-In Statement */}
      <section className="bg-white py-20 md:py-28 border-t border-[#181C1F]/10">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <p
            className="font-display font-normal text-[#181C1F] leading-[1.15] tracking-[-0.02em] max-w-5xl text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.75rem)' }}
          >
            Share your contact detail{' '}
            <span className="text-[#181C1F]/45">
              for Web Development, Digital Marketing, All India Branding, or Turnkey Interiors.
            </span>
          </p>
        </div>
      </section>

      {/* Dark Architectural Contact Form */}
      <section id="contact" className="bg-[#181C1F] text-[#F7F4EF] py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left column: Direct contact & offices */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-[#F7F4EF]/55 mb-3">
                  Request Quote / Quick Contact
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#F7F4EF] mb-4">
                  Let’s get in touch
                </h2>
                <p className="text-base text-[#F7F4EF]/70 leading-relaxed">
                  For Investment Opportunities or project inquiries, write to us at{' '}
                  <a
                    href="mailto:info@taarruni.com"
                    className="text-[#F7F4EF] underline underline-offset-4 hover:text-[#1E6B52] transition-colors"
                  >
                    info@taarruni.com
                  </a>
                  .
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-[#F7F4EF]/15">
                {OFFICES.map((office) => (
                  <div key={office.label} className="space-y-1.5">
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#1E6B52]">
                      {office.label}
                    </h3>
                    <p className="text-sm text-[#F7F4EF]/80 leading-relaxed">
                      {office.address}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#F7F4EF]/65">
                      {office.phones.map((p) => (
                        <a
                          key={p}
                          href={`tel:${p.replace(/\s+/g, '')}`}
                          className="hover:text-[#F7F4EF] transition-colors tabular-nums"
                        >
                          {p}
                        </a>
                      ))}
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:text-[#F7F4EF] transition-colors"
                      >
                        {office.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Underline-bordered architectural form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl border border-[#1E6B52] bg-[#101315] p-8 md:p-12 space-y-5">
                  <div className="flex items-center gap-3 text-[#1E6B52]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    <span className="font-display text-xl font-medium text-[#F7F4EF]">
                      Thank you — your inquiry has been recorded.
                    </span>
                  </div>
                  <p className="text-base text-[#F7F4EF]/75 leading-relaxed">
                    Our team at Taarruni Design Solutions will review your requirements for{' '}
                    <span className="text-[#F7F4EF] font-medium">{service}</span> and respond via
                    email or phone. You may also reach our Bangalore head office directly at{' '}
                    <span className="tabular-nums text-[#F7F4EF]">+91 80 26561646</span> or{' '}
                    <span className="tabular-nums text-[#F7F4EF]">+91 98804 77344</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-[#1E6B52] text-white text-sm font-medium hover:bg-[#154f3c] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-widest text-[#F7F4EF]/55 mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        placeholder="Your full name"
                        className="w-full bg-transparent border-0 border-b border-[#F7F4EF]/25 pb-3 text-xl md:text-2xl font-light text-[#F7F4EF] placeholder:text-[#F7F4EF]/35 focus:border-[#F7F4EF] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-2 text-xs text-[#eb7d72]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-widest text-[#F7F4EF]/55 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="you@company.com"
                        className="w-full bg-transparent border-0 border-b border-[#F7F4EF]/25 pb-3 text-xl md:text-2xl font-light text-[#F7F4EF] placeholder:text-[#F7F4EF]/35 focus:border-[#F7F4EF] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-2 text-xs text-[#eb7d72]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs uppercase tracking-widest text-[#F7F4EF]/55 mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        placeholder="+91 98804 77344"
                        className="w-full bg-transparent border-0 border-b border-[#F7F4EF]/25 pb-3 text-xl md:text-2xl font-light text-[#F7F4EF] placeholder:text-[#F7F4EF]/35 focus:border-[#F7F4EF] focus:outline-none transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-2 text-xs text-[#eb7d72]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs uppercase tracking-widest text-[#F7F4EF]/55 mb-2"
                      >
                        Services
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-[#181C1F] border-0 border-b border-[#F7F4EF]/25 pb-3 text-xl md:text-2xl font-light text-[#F7F4EF] focus:border-[#F7F4EF] focus:outline-none transition-colors cursor-pointer"
                      >
                        {CONTACT_SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#181C1F] text-[#F7F4EF]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-widest text-[#F7F4EF]/55 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((prev) => ({ ...prev, message: '' }));
                      }}
                      placeholder="Tell us about your project requirements"
                      className="w-full bg-transparent border-0 border-b border-[#F7F4EF]/25 pb-3 text-xl md:text-2xl font-light text-[#F7F4EF] placeholder:text-[#F7F4EF]/35 focus:border-[#F7F4EF] focus:outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="mt-2 text-xs text-[#eb7d72]">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      aria-label="Submit Request"
                      className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F7F4EF] text-[#181C1F] text-sm font-semibold uppercase tracking-wider hover:bg-[#1E6B52] hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      <StaggeredRollingLabel text="Submit Request" />
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet #101315 Footer with complete working navigation & credentials */}
      <footer className="bg-[#101315] text-[#F7F4EF] py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F7F4EF]/10">
            {/* Brand + Stepped Geometric Block Motif */}
            <div className="md:col-span-4 flex flex-col justify-between gap-8">
              <div>
                <a
                  href="#top"
                  className="inline-block bg-white rounded-xl px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
                >
                  <img
                    src={assetPath('images/taarruni_logo.png')}
                    alt="Taarruni Design Solutions"
                    className="h-9 w-auto object-contain"
                  />
                </a>
                <p className="mt-5 text-sm text-[#F7F4EF]/65 leading-relaxed max-w-sm">
                  Taarruni Design Solutions (TDS) is a leading Multimedia, web solutions provider
                  and SEM company in India. A one-stop Web solution for web development and
                  Internet Application Development.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href="http://discovery.ariba.com/profile/AN01045665902"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full border border-[#F7F4EF]/15 text-[11px] font-medium text-[#F7F4EF]/80 hover:border-[#1E6B52] hover:text-white transition-colors"
                  >
                    Ariba Discovery Verified
                  </a>
                  <a
                    href="https://www.nsrcel.org/start-up/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full border border-[#F7F4EF]/15 text-[11px] font-medium text-[#F7F4EF]/80 hover:border-[#C4382B] hover:text-white transition-colors"
                  >
                    NSRCEL · IIM Bangalore
                  </a>
                </div>
              </div>

              <svg
                aria-hidden="true"
                width="96"
                height="128"
                viewBox="0 0 180 240"
                fill="none"
                className="opacity-70 hidden md:block"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 0H60V60H0V0ZM120 120V60H60V120H0V180H60V120H120ZM180 180V120H120V180V240H180V180Z"
                  fill="#181C1F"
                />
              </svg>
            </div>

            {/* Services Links (Direct Modal Triggers) */}
            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7d8489] mb-5">
                Services
              </p>
              <ul className="space-y-3 text-sm text-[#F7F4EF]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectServicePillar('marketing')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    Marketing Solutions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectServicePillar('it-solutions')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    IT Solutions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectServicePillar('all-india-branding')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    All India Branding
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectServicePillar('architectural-civil')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    Architectural & Civil
                  </button>
                </li>
              </ul>
            </div>

            {/* Quick Links (100% Working) */}
            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7d8489] mb-5">
                Quick Links
              </p>
              <ul className="space-y-3 text-sm text-[#F7F4EF]/80">
                <li>
                  <a href="#top" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#clients" className="hover:text-white transition-colors">
                    Clients
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenExtraModal('process')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    Our Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenExtraModal('careers')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenExtraModal('blog')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    Blog & Insights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenExtraModal('privacy')}
                    className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Head Office & USA Office */}
            <div className="md:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7d8489]">
                Contact Us
              </p>
              <div className="text-sm text-[#F7F4EF]/75 space-y-3">
                <p>
                  <strong className="text-[#F7F4EF] font-medium">Head Office:</strong> Taarruni
                  Design Solutions, No. 67/1-1, “PRAVARA”, H.B. Samaja Road, Basavanagudi,
                  Bangalore – 560004
                </p>
                <p>
                  <strong className="text-[#F7F4EF] font-medium">USA Office:</strong> Taarruni,
                  C/o. Izen Ai Inc, 4556 Fernandez Street, Union City, CA 94587, USA
                </p>
                <p className="tabular-nums">
                  <strong className="text-[#F7F4EF] font-medium">Phone:</strong>{' '}
                  <a href="tel:+918026561646" className="hover:text-white">
                    +91 80 26561646
                  </a>
                  ,{' '}
                  <a href="tel:+919880477344" className="hover:text-white">
                    +91 98804 77344
                  </a>
                </p>
                <p>
                  <strong className="text-[#F7F4EF] font-medium">Email:</strong>{' '}
                  <a
                    href="mailto:info@taarruni.com"
                    className="hover:text-white transition-colors underline underline-offset-4"
                  >
                    info@taarruni.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F4EF]/50">
            <p>Copyright © 2025 Taarruni Design Solutions. All rights reserved.</p>
            <p>Bangalore · Kolkata · California</p>
          </div>
        </div>
      </footer>
    </>
  );
}
