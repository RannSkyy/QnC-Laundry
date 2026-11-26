import { useState } from 'react';
import { motion } from 'motion/react';
import { WHY_US_ITEMS } from '../data/laundryData';
import { SplitTextHeading } from './SplitTextHeading';

export function WhyUsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="keunggulan" className="py-14 sm:py-18 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SplitTextHeading
            as="h2"
            text="Kenapa Harus QnC Laundry?"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-[34px] tracking-tight text-[#18181B] text-balance"
          />
          <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
            Tersedia berbagai pilihan layanan yang siap membantu Anda di kala sibuk seharian~
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_US_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative rounded-xl overflow-hidden aspect-[4/3.6] bg-slate-900 shadow-md"
            >
              {!failedImages[item.id] ? (
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white/60">
                  <i className="ri-shield-check-line text-5xl" aria-hidden="true" />
                </div>
              )}

              {/* Contrast Scrim for Readable Overlay Text */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-center text-white">
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/90 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
