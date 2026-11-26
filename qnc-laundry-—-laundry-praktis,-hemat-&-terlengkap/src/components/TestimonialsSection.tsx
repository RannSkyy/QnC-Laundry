import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS } from '../data/laundryData';
import { paginateItems } from '../utils/laundryLogic';
import { SplitTextHeading } from './SplitTextHeading';

export function TestimonialsSection() {
  const [page, setPage] = useState(1);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});
  const { items, currentPage, totalPages } = paginateItems(TESTIMONIALS, page, 2);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section id="testimoni" className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold text-[#12C200]">
            Dipercaya oleh 100K+ masyarakat di seluruh Indonesia
          </p>
          <SplitTextHeading
            as="h2"
            text="Apa Kata Mereka?"
            className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-[36px] tracking-tight text-[#18181B] text-balance"
          />
        </div>

        {/* 2-Column Testimonial Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {items.map((item, idx) => {
              const showImage = Boolean(item.avatar) && !failedAvatars[item.id];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl border border-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  {/* Portrait Photo or Styled Monogram */}
                  <div className="w-24 h-24 sm:w-32 sm:h-36 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    {showImage ? (
                      <img
                        src={item.avatar}
                        alt={`Foto ${item.name}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedAvatars((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div
                        className={`w-full h-full ${item.accentBg} text-white flex flex-col items-center justify-center`}
                      >
                        <span className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                          {item.initials}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Quote Content */}
                  <div className="flex-1 min-w-0">
                    <div
                      className="flex items-center gap-1 text-[#12C200]"
                      aria-label={`Rating ${item.rating} dari 5 bintang`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <i
                          key={starIdx}
                          className="ri-star-fill text-base"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {item.quote}
                    </p>

                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-display font-bold text-sm text-[#18181B]">
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-400">{item.role}</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Functional Pagination Bar */}
        <nav
          aria-label="Navigasi Halaman Testimoni"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2"
        >
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200]"
          >
            <i className="ri-arrow-left-line" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-1.5">
            {pageNumbers.map((num) => {
              const isActive = num === currentPage;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`Halaman testimoni ${num}`}
                  className={`w-8 h-8 rounded-md text-xs sm:text-sm font-semibold tabular-nums transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] ${
                    isActive
                      ? 'bg-[#12C200] text-white shadow-sm'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200]"
          >
            <span>Next</span>
            <i className="ri-arrow-right-line" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </section>
  );
}
