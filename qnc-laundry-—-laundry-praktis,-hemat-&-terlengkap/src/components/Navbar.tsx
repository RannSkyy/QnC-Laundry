import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES } from '../data/laundryData';
import type { ServiceItem } from '../types/laundry';

interface NavbarProps {
  onNavigate: (sectionId: string, options?: { partnershipTab?: 'kemitraan' | 'partnership' }) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking: () => void;
}

export function Navbar({
  onNavigate,
  onSelectService,
  onOpenBooking,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    sectionId: string,
    options?: { partnershipTab?: 'kemitraan' | 'partnership' }
  ) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(sectionId, options);
  };

  const navTextClass = isScrolled
    ? 'text-slate-700 hover:text-[#12C200]'
    : 'lg:text-white/95 lg:hover:text-white text-slate-800 hover:text-[#12C200]';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-transparent pt-5 pb-4 lg:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] rounded-lg px-1"
          aria-label="QnC Laundry Beranda"
        >
          <span className="relative inline-flex items-center font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#12C200]">
            <svg
              width="28"
              height="12"
              viewBox="0 0 28 12"
              fill="none"
              aria-hidden="true"
              className="absolute -top-2 left-1 text-[#12C200]"
            >
              <path
                d="M2 10C6.5 3.5 21.5 3.5 26 10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="14" cy="2.5" r="2" fill="currentColor" />
            </svg>
            QnC
          </span>
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#12C200]">
            Laundry
          </span>
        </a>

        {/* Right Cluster: Desktop Navigation Links + Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-6 lg:gap-7 ml-auto shrink-0">
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className={`transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] rounded px-1.5 py-1 ${navTextClass}`}
            >
              Home
            </a>

            {/* Layanan Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] rounded px-1.5 py-1 ${navTextClass}`}
              >
                <span>Layanan</span>
                <i
                  className={`ri-arrow-down-s-line text-base transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50"
                    role="menu"
                  >
                    {SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setDropdownOpen(false);
                          onNavigate('layanan');
                          onSelectService(service);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-green-50/70 transition-colors group cursor-pointer"
                      >
                        <span className="w-9 h-9 rounded-full bg-green-50 border border-[#12C200]/25 flex items-center justify-center text-[#12C200] shrink-0 group-hover:bg-[#12C200] group-hover:text-white transition-colors">
                          <i className={`${service.iconClass} text-lg`} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0FA800] truncate">
                            {service.title}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {service.startingPriceLabel}
                          </p>
                        </div>
                      </button>
                    ))}
                    <div className="mt-1 pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('layanan')}
                        className="w-full px-3 py-2 text-xs font-semibold text-[#12C200] hover:bg-green-50 rounded-lg text-center transition-colors cursor-pointer"
                      >
                        Lihat Semua Layanan
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#lokasi"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('lokasi');
              }}
              className={`transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] rounded px-1.5 py-1 ${navTextClass}`}
            >
              Lokasi
            </a>

            <a
              href="#partnership"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('partnership', { partnershipTab: 'partnership' });
              }}
              className={`transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] rounded px-1.5 py-1 ${navTextClass}`}
            >
              Partnership
            </a>

            <a
              href="#kemitraan"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('partnership', { partnershipTab: 'kemitraan' });
              }}
              className={`transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] rounded px-1.5 py-1 ${navTextClass}`}
            >
              Kemitraan
            </a>
          </nav>

          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#12C200] hover:bg-[#0FA800] active:scale-[0.98] text-white text-sm font-semibold shadow-md shadow-green-600/20 transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#12C200]"
          >
            <span>Pesan Sekarang</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`lg:hidden w-11 h-11 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] ${
              isScrolled
                ? 'text-slate-800 hover:bg-slate-100'
                : 'text-slate-800 bg-white/90 shadow-sm hover:bg-white'
            }`}
          >
            <i
              className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-3-line'} text-2xl`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-t border-slate-100 shadow-xl px-5 py-4 space-y-1"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-green-50 hover:text-[#12C200]"
            >
              Home
            </a>

            <div>
              <button
                type="button"
                onClick={() => setMobileLayananOpen((prev) => !prev)}
                aria-expanded={mobileLayananOpen}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-green-50 hover:text-[#12C200] cursor-pointer"
              >
                <span>Layanan</span>
                <i
                  className={`ri-arrow-down-s-line text-lg transition-transform ${
                    mobileLayananOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileLayananOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate('layanan');
                        onSelectService(service);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm text-slate-600 hover:bg-green-50 hover:text-[#0FA800] cursor-pointer"
                    >
                      <i className={`${service.iconClass} text-[#12C200]`} aria-hidden="true" />
                      <span>{service.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#lokasi"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('lokasi');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-green-50 hover:text-[#12C200]"
            >
              Lokasi
            </a>
            <a
              href="#partnership"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('partnership', { partnershipTab: 'partnership' });
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-green-50 hover:text-[#12C200]"
            >
              Partnership
            </a>
            <a
              href="#kemitraan"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('partnership', { partnershipTab: 'kemitraan' });
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-green-50 hover:text-[#12C200]"
            >
              Kemitraan
            </a>
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('kontak');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-green-50 hover:text-[#12C200]"
            >
              Hubungi Kami
            </a>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-lg bg-[#12C200] hover:bg-[#0FA800] text-white text-sm font-semibold shadow-md shadow-green-600/20 cursor-pointer"
              >
                Pesan Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
