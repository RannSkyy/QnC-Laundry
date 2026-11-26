import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ServiceItem } from '../types/laundry';
import { formatRupiah } from '../utils/laundryLogic';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (service: ServiceItem) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-[#12C200] to-[#0FA800] text-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white text-[#12C200] flex items-center justify-center shrink-0">
                  <i className={`${service.iconClass} text-2xl`} aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="service-modal-title"
                    className="font-display font-bold text-lg sm:text-xl"
                  >
                    {service.title}
                  </h3>
                  <p className="text-xs text-white/90">{service.duration}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail layanan"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm text-slate-600 leading-relaxed">
                {service.shortDesc}
              </p>

              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 mb-3">
                  Daftar Harga Layanan
                </h4>
                <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                  {service.subItems.map((sub) => (
                    <div
                      key={sub.name}
                      className="flex items-center justify-between gap-4 px-4 py-3 bg-white text-sm"
                    >
                      <span className="text-slate-700">{sub.name}</span>
                      <span className="font-semibold text-[#0FA800] tabular-nums whitespace-nowrap">
                        {formatRupiah(sub.price)}
                        <span className="text-xs font-normal text-slate-500">
                          {sub.unit}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 mb-2.5">
                  Standar Kualitas QnC
                </h4>
                <ul className="space-y-2">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600"
                    >
                      <i
                        className="ri-check-double-line text-[#12C200] text-base mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => onBookService(service)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#12C200] hover:bg-[#0FA800] text-white text-sm font-semibold shadow-sm shadow-green-600/20 cursor-pointer"
              >
                <i className="ri-truck-line" aria-hidden="true" />
                <span>Pesan Layanan Ini</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
