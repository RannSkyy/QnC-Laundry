import type {
  BookingFormValues,
  ContactFormValues,
  OutletLocation,
  ServiceId,
  ServiceItem,
} from '../types/laundry';

export function formatRupiah(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  return 'Rp ' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function calculateOrderEstimate(
  service: Pick<ServiceItem, 'basePrice' | 'minOrder'>,
  quantity: number,
  isExpress: boolean
): {
  billableQuantity: number;
  subtotal: number;
  expressFee: number;
  deliveryFee: number;
  total: number;
} {
  const safeQty = Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
  const billableQuantity = safeQty > 0 ? Math.max(service.minOrder, safeQty) : 0;
  const subtotal = billableQuantity * service.basePrice;
  const expressFee = isExpress ? Math.round(subtotal * 0.5) : 0;
  const deliveryFee = 0; // Gratis Antar Jemput
  return {
    billableQuantity,
    subtotal,
    expressFee,
    deliveryFee,
    total: subtotal + expressFee + deliveryFee,
  };
}

export function isValidIndonesianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  return /^(?:\+62|62|0)8[1-9][0-9]{6,11}$/.test(cleaned);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateBookingForm(
  values: BookingFormValues,
  minOrder: number
): Partial<Record<keyof BookingFormValues, string>> {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }
  if (!isValidIndonesianPhone(values.whatsapp)) {
    errors.whatsapp = 'Masukkan nomor WhatsApp aktif (contoh: 081234567890).';
  }
  if (!values.address.trim() || values.address.trim().length < 8) {
    errors.address = 'Alamat penjemputan minimal 8 karakter.';
  }
  if (!Number.isFinite(values.quantity) || values.quantity < minOrder) {
    errors.quantity = `Minimal pemesanan adalah ${minOrder}.`;
  }
  if (!values.pickupSlot.trim()) {
    errors.pickupSlot = 'Pilih jadwal penjemputan.';
  }

  return errors;
}

export function validateContactForm(
  values: ContactFormValues
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Nama lengkap wajib diisi (minimal 2 karakter).';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Format email tidak valid (contoh: nama@email.com).';
  }
  if (values.whatsapp.trim() && !isValidIndonesianPhone(values.whatsapp)) {
    errors.whatsapp = 'Nomor WhatsApp tidak valid (contoh: 081234567890).';
  }
  if (!values.topic.trim()) {
    errors.topic = 'Pilih topik keperluan.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter agar tim kami dapat membantu Anda.';
  }

  return errors;
}

export function paginateItems<T>(
  items: readonly T[],
  page: number,
  perPage: number
): {
  items: T[];
  currentPage: number;
  totalPages: number;
} {
  const safePerPage = Math.max(1, perPage);
  const totalPages = Math.max(1, Math.ceil(items.length / safePerPage));
  const currentPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (currentPage - 1) * safePerPage;
  return {
    items: items.slice(start, start + safePerPage),
    currentPage,
    totalPages,
  };
}

export function filterOutlets(
  outlets: readonly OutletLocation[],
  city: string,
  query: string
): OutletLocation[] {
  const normalizedCity = city.trim().toLowerCase();
  const normalizedQuery = query.trim().toLowerCase();

  return outlets.filter((outlet) => {
    const cityMatch =
      !normalizedCity ||
      normalizedCity === 'semua' ||
      outlet.city.toLowerCase() === normalizedCity;
    if (!cityMatch) return false;
    if (!normalizedQuery) return true;
    return (
      outlet.name.toLowerCase().includes(normalizedQuery) ||
      outlet.city.toLowerCase().includes(normalizedQuery) ||
      outlet.address.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getServiceById(
  services: readonly ServiceItem[],
  id: ServiceId
): ServiceItem {
  return services.find((s) => s.id === id) ?? services[0];
}
