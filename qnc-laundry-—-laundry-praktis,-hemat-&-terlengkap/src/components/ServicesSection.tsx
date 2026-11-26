import { motion } from 'motion/react';
import { SERVICES } from '../data/laundryData';
import type { ServiceItem } from '../types/laundry';
import { SplitTextHeading } from './SplitTextHeading';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="layanan" className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SplitTextHeading
            as="h2"
            text="Layanan Lengkap, Praktis & Terjangkau"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-[34px] tracking-tight text-[#18181B] text-balance"
          />
          <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
            Tersedia berbagai pilihan layanan yang siap membantu Anda di kala sibuk seharian~
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-xl border border-slate-100 shadow-[0_6px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(18,194,0,0.12)] p-6 flex flex-col items-center text-center transition-shadow duration-200"
            >
              {/* Double concentric green ring icon matching reference */}
              <div className="w-20 h-20 rounded-full border-2 border-[#12C200]/25 bg-green-50/40 flex items-center justify-center mb-6 group-hover:border-[#12C200]/60 transition-colors">
                <div className="w-14 h-14 rounded-full border border-[#12C200]/45 bg-white flex items-center justify-center text-[#12C200] group-hover:bg-[#12C200] group-hover:text-white transition-colors">
                  <i className={`${service.iconClass} text-2xl`} aria-hidden="true" />
                </div>
              </div>

              <h3 className="font-display font-bold text-base sm:text-lg text-[#18181B]">
                {service.title}
              </h3>

              <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 tabular-nums">
                {service.startingPriceLabel}
              </p>

              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="mt-6 w-full py-2.5 px-4 rounded-md bg-[#12C200] hover:bg-[#0FA800] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-green-600/20 transition-all cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#12C200]"
              >
                Lihat Detail Layanan
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
