import { useState } from 'react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/laundryData';
import { SplitTextHeading } from './SplitTextHeading';

interface HeroSectionProps {
  onLearnMore: () => void;
}

export function HeroSection({ onLearnMore }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden pt-20 pb-8 lg:py-0 min-h-[580px] lg:min-h-[650px] flex items-center"
    >
      {/* Right Diagonal Hero Photography (extends up under right navbar on desktop) */}
      <div className="hidden lg:block absolute top-0 right-0 w-[64%] h-full pointer-events-none select-none">
        {/* Pale green diagonal accent stripe */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#9AE68E] hero-stripe-clip z-10"
        />
        {/* Clipped laundry towels photograph */}
        <div className="relative w-full h-full hero-diagonal-clip bg-slate-800">
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="Tumpukan handuk bersih terlipat rapi di rak QnC Laundry"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white/70">
              <i className="ri-t-shirt-air-line text-6xl" aria-hidden="true" />
            </div>
          )}
          {/* Subtle top & left gradient scrim so top navbar links remain crisp white */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/25 to-black/15"
          />
        </div>
      </div>

      {/* Main Container */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 py-8 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-6 max-w-xl relative">
            {/* Decorative Orange Lightning Bolt (matches reference) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="hidden sm:flex absolute -top-10 right-6 md:right-10 text-[#FF6B00] pointer-events-none"
            >
              <i className="ri-flashlight-fill text-4xl drop-shadow-sm" />
            </motion.div>

            <SplitTextHeading
              as="h1"
              triggerOnMount
              text="Laundry Praktis, Hemat & Terlengkap #Anti Tertukar"
              className="font-display font-extrabold text-[34px] sm:text-[42px] lg:text-[46px] leading-[1.16] tracking-tight text-[#18181B] text-balance"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed max-w-md"
            >
              Solusi tepat untuk Anda yang sibuk seharian, kami siap antar jemput barang anda~
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex items-center gap-4"
            >
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#12C200] hover:bg-[#0FA800] active:scale-[0.98] text-white text-sm sm:text-base font-semibold shadow-lg shadow-green-600/25 transition-all cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#12C200]"
              >
                <span>Pelajari Selengkapnya</span>
              </button>
            </motion.div>

            {/* Decorative Yellow 4-Point Sparkle (matches reference) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-8 ml-16 sm:ml-24 inline-block text-[#FACC15] pointer-events-none"
            >
              <i className="ri-sparkling-2-fill text-3xl" />
            </motion.div>
          </div>

          {/* Mobile / Tablet Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:hidden relative rounded-2xl overflow-hidden shadow-lg border-4 border-[#9AE68E]/60 aspect-[4/3]"
          >
            {!imgError ? (
              <img
                src={HERO_IMAGE}
                alt="Tumpukan handuk bersih terlipat rapi di rak QnC Laundry"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-slate-100 flex items-center justify-center text-[#12C200]">
                <i className="ri-t-shirt-air-line text-5xl" aria-hidden="true" />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
