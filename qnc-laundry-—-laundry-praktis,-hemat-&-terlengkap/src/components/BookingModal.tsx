import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  OUTLET_LOCATIONS,
  PICKUP_TIME_SLOTS,
  SERVICES,
} from '../data/laundryData';
import type {
  BookingFormValues,
  BookingReceipt,
  ServiceId,
} from '../types/laundry';
import {
  calculateOrderEstimate,
  formatRupiah,
  getServiceById,
  validateBookingForm,
} from '../utils/laundryLogic';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId?: ServiceId;
  initialOutletId?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialServiceId = 'kiloan',
  initialOutletId = OUTLET_LOCATIONS[0].id,
  onClose,
}: BookingModalProps) {
  const [values, setValues] = useState<BookingFormValues>({
    name: '',
    whatsapp: '',
    address: '',
    outletId: initialOutletId,
    serviceId: initialServiceId,
    quantity: 3,
    isExpress: false,
    pickupSlot: PICKUP_TIME_SLOTS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof BookingFormValues, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const service = getServiceById(SERVICES, initialServiceId);
    setValues((prev) => ({
      ...prev,
      serviceId: initialServiceId,
      outletId: initialOutletId,
      quantity: Math.max(service.minOrder, prev.quantity),
    }));
    setErrors({});
    setReceipt(null);
  }, [isOpen, initialServiceId, initialOutletId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeService = useMemo(
    () => getServiceById(SERVICES, values.serviceId),
    [values.serviceId]
  );

  const estimate = useMemo(
    () => calculateOrderEstimate(activeService, values.quantity, values.isExpress),
    [activeService, values.quantity, values.isExpress]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(values, activeService.minOrder);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const selectedOutlet =
        OUTLET_LOCATIONS.find((o) => o.id === values.outletId) ??
        OUTLET_LOCATIONS[0];
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      setReceipt({
        orderCode: `QNC-${randomCode}`,
        customerName: values.name.trim(),
        serviceTitle: activeService.title,
        quantity: estimate.billableQuantity,
        unit: activeService.unit,
        isExpress: values.isExpress,
        estimatedTotal: estimate.total,
        pickupSlot: values.pickupSlot,
        outletName: selectedOutlet.name,
      });
      setIsSubmitting(false);
    }, 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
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
            className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#12C200] to-[#0FA800] text-white flex items-center justify-between gap-4">
              <div>
                <h3
                  id="booking-modal-title"
                  className="font-display font-bold text-lg sm:text-xl"
                >
                  Pesan Jemput Laundry Gratis
                </h3>
                <p className="text-xs text-white/90">
                  1 Nota 1 Mesin · Perekaman CCTV Anti Tertukar
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup form pemesanan"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            {receipt ? (
              <div className="p-6 sm:p-8 overflow-y-auto text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 text-[#12C200] flex items-center justify-center mx-auto">
                  <i className="ri-check-line text-3xl" aria-hidden="true" />
                </div>
                <h4 className="mt-4 font-display font-bold text-xl text-slate-900">
                  Pesanan Penjemputan Terjadwal!
                </h4>
                <p className="mt-1.5 text-sm text-slate-600">
                  Kode Booking Anda:{' '}
                  <span className="font-bold text-[#0FA800] tabular-nums">
                    {receipt.orderCode}
                  </span>
                </p>

                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-left space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Pelanggan</span>
                    <span className="font-semibold text-slate-900">{receipt.customerName}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Outlet</span>
                    <span className="font-medium text-slate-800">{receipt.outletName}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Layanan</span>
                    <span className="font-medium text-slate-800">
                      {receipt.serviceTitle} ({receipt.quantity} {receipt.unit})
                      {receipt.isExpress ? ' · Express' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Jadwal Jemput</span>
                    <span className="font-medium text-slate-800">{receipt.pickupSlot}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Biaya Antar Jemput</span>
                    <span className="font-semibold text-[#0FA800]">Gratis (Rp 0)</span>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200 flex justify-between gap-3">
                    <span className="font-semibold text-slate-900">Estimasi Total</span>
                    <span className="font-display font-bold text-base text-[#0FA800] tabular-nums">
                      {formatRupiah(receipt.estimatedTotal)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Buat Pesanan Baru
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-lg bg-[#12C200] hover:bg-[#0FA800] text-white text-sm font-semibold cursor-pointer"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 overflow-y-auto space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                      }}
                      placeholder="Nama anda"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] ${
                        errors.name ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-whatsapp"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="booking-whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, whatsapp: e.target.value }));
                        if (errors.whatsapp) setErrors((er) => ({ ...er, whatsapp: undefined }));
                      }}
                      placeholder="081234567890"
                      aria-invalid={Boolean(errors.whatsapp)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] ${
                        errors.whatsapp ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                      }`}
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs text-red-600">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Alamat Penjemputan
                  </label>
                  <input
                    id="booking-address"
                    type="text"
                    value={values.address}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, address: e.target.value }));
                      if (errors.address) setErrors((er) => ({ ...er, address: undefined }));
                    }}
                    placeholder="Jalan, nomor rumah/kos, dan patokan terdekat"
                    aria-invalid={Boolean(errors.address)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] ${
                      errors.address ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-outlet"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Outlet Terdekat
                    </label>
                    <select
                      id="booking-outlet"
                      value={values.outletId}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, outletId: e.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200]"
                    >
                      {OUTLET_LOCATIONS.map((outlet) => (
                        <option key={outlet.id} value={outlet.id}>
                          {outlet.name} ({outlet.city})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-slot"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Jadwal Penjemputan
                    </label>
                    <select
                      id="booking-slot"
                      value={values.pickupSlot}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, pickupSlot: e.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200]"
                    >
                      {PICKUP_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Pilih Layanan
                    </label>
                    <select
                      id="booking-service"
                      value={values.serviceId}
                      onChange={(e) => {
                        const nextId = e.target.value as ServiceId;
                        const nextService = getServiceById(SERVICES, nextId);
                        setValues((v) => ({
                          ...v,
                          serviceId: nextId,
                          quantity: Math.max(nextService.minOrder, v.quantity),
                        }));
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title} ({formatRupiah(svc.basePrice)}/{svc.unit})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-quantity"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Perkiraan Berat / Jumlah ({activeService.unit})
                    </label>
                    <input
                      id="booking-quantity"
                      type="number"
                      min={activeService.minOrder}
                      max={100}
                      value={values.quantity}
                      onChange={(e) => {
                        const qty = Number(e.target.value);
                        setValues((v) => ({ ...v, quantity: qty }));
                        if (errors.quantity) setErrors((er) => ({ ...er, quantity: undefined }));
                      }}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] ${
                        errors.quantity ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                      }`}
                    />
                    {errors.quantity && (
                      <p className="mt-1 text-xs text-red-600">{errors.quantity}</p>
                    )}
                  </div>
                </div>

                {/* Express Option */}
                <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={values.isExpress}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, isExpress: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#12C200] rounded"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Layanan Express Selesai Hari Ini
                      </p>
                      <p className="text-xs text-slate-500">
                        Prioritas pengerjaan cepat (+50% tarif dasar)
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0FA800] tabular-nums">
                    +{formatRupiah(estimate.expressFee)}
                  </span>
                </label>

                {/* Live Price Summary */}
                <div className="rounded-xl bg-green-50/70 border border-green-200 p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-600">
                      Estimasi Total ({estimate.billableQuantity} {activeService.unit} · Gratis Ongkir)
                    </p>
                    <p className="font-display font-bold text-xl text-[#0FA800] tabular-nums">
                      {formatRupiah(estimate.total)}
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#12C200] hover:bg-[#0FA800] disabled:opacity-60 text-white text-sm font-semibold shadow-md shadow-green-600/20 cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin" aria-hidden="true" />
                        <span>Memproses...</span>
                      </>
                    ) : (
                      <>
                        <i className="ri-truck-line" aria-hidden="true" />
                        <span>Konfirmasi Jemput</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
