import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BackToTopButton } from './components/BackToTopButton';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationsAndPartnershipSection } from './components/LocationsAndPartnershipSection';
import { Navbar } from './components/Navbar';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ValueBannerSection } from './components/ValueBannerSection';
import { WhyUsSection } from './components/WhyUsSection';
import { OUTLET_LOCATIONS } from './data/laundryData';
import type { OutletLocation, ServiceId, ServiceItem } from './types/laundry';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<ServiceId>('kiloan');
  const [bookingOutletId, setBookingOutletId] = useState<string>(OUTLET_LOCATIONS[0].id);
  const [activePartnershipTab, setActivePartnershipTab] = useState<'kemitraan' | 'partnership'>('partnership');
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string, options?: { partnershipTab?: 'kemitraan' | 'partnership' }) => {
      if (options?.partnershipTab) {
        setActivePartnershipTab(options.partnershipTab);
      }

      if (sectionId === 'home') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const handleScrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenBooking = useCallback(
    (serviceId: ServiceId = 'kiloan', outletId: string = OUTLET_LOCATIONS[0].id) => {
      setBookingServiceId(serviceId);
      setBookingOutletId(outletId);
      setBookingOpen(true);
    },
    []
  );

  const handleBookFromDetailModal = useCallback(
    (service: ServiceItem) => {
      setSelectedService(null);
      handleOpenBooking(service.id, bookingOutletId);
    },
    [bookingOutletId, handleOpenBooking]
  );

  const handleOrderFromOutlet = useCallback(
    (outlet: OutletLocation) => {
      handleOpenBooking(outlet.services[0] ?? 'kiloan', outlet.id);
    },
    [handleOpenBooking]
  );

  const handleInquireTopic = useCallback(
    (topic: string) => {
      setContactTopic(topic);
      handleNavigate('kontak');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
      <Navbar
        onNavigate={handleNavigate}
        onSelectService={(svc) => setSelectedService(svc)}
        onOpenBooking={() => handleOpenBooking('kiloan')}
      />

      <main className="flex-1">
        <HeroSection onLearnMore={() => handleNavigate('layanan')} />
        <ValueBannerSection />
        <ServicesSection onSelectService={(svc) => setSelectedService(svc)} />
        <WhyUsSection />
        <TestimonialsSection />
        <ContactSection preselectedTopic={contactTopic} />
        <LocationsAndPartnershipSection
          activePartnershipTab={activePartnershipTab}
          onChangePartnershipTab={setActivePartnershipTab}
          onOrderFromOutlet={handleOrderFromOutlet}
          onInquireTopic={handleInquireTopic}
        />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking('kiloan')}
      />

      <BackToTopButton onClick={handleScrollToTop} />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={handleBookFromDetailModal}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialServiceId={bookingServiceId}
        initialOutletId={bookingOutletId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
