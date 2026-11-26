import { motion } from 'motion/react';
import { VALUE_FEATURES } from '../data/laundryData';
import { SplitTextHeading } from './SplitTextHeading';

export function ValueBannerSection() {
  return (
    <section
      aria-label="Keunggulan Layanan Online"
      className="relative z-30 max-w-6xl mx-auto px-5 sm:px-8 mt-2 lg:-mt-10 pb-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-gradient-to-br from-[#16C800] via-[#12C200] to-[#0DA800] text-white px-6 py-11 sm:px-12 sm:py-14 shadow-xl shadow-green-600/15"
      >
        <div className="text-center max-w-2xl mx-auto">
          <SplitTextHeading
            as="h2"
            text="Pekerjaan Rumah Jadi Lebih Mudah~"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-[32px] tracking-tight text-white text-balance"
          />
          <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
            Kami telah membantu lebih dari 1000+ pengguna yang telah mempercayai
            layanan lengkap dan praktis dari Qnc Laundry
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {VALUE_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center text-center px-2 py-2 rounded-xl transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-white text-[#12C200] shadow-md flex items-center justify-center mb-4">
                <i className={`${feature.iconClass} text-2xl`} aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed max-w-xs">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
