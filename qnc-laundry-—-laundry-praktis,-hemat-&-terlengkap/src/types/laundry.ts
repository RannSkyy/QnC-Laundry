export type ServiceId = 'kiloan' | 'cuci-kering' | 'sepatu-tas' | 'setrika';

export interface ServiceSubItem {
  name: string;
  price: number;
  unit: string;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  startingPriceLabel: string;
  basePrice: number;
  unit: 'kg' | 'pcs';
  minOrder: number;
  duration: string;
  iconClass: string;
  shortDesc: string;
  highlights: string[];
  subItems: ServiceSubItem[];
}

export interface ValueFeature {
  id: string;
  title: string;
  description: string;
  iconClass: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar?: string;
  initials: string;
  accentBg: string;
}

export interface OutletLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  isOpen24h?: boolean;
  services: ServiceId[];
}

export interface PartnershipProgram {
  id: string;
  category: 'kemitraan' | 'partnership';
  title: string;
  subtitle: string;
  estimateLabel: string;
  iconClass: string;
  benefits: string[];
  topicValue: string;
}

export interface BookingFormValues {
  name: string;
  whatsapp: string;
  address: string;
  outletId: string;
  serviceId: ServiceId;
  quantity: number;
  isExpress: boolean;
  pickupSlot: string;
  notes: string;
}

export interface BookingReceipt {
  orderCode: string;
  customerName: string;
  serviceTitle: string;
  quantity: number;
  unit: string;
  isExpress: boolean;
  estimatedTotal: number;
  pickupSlot: string;
  outletName: string;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  whatsapp: string;
  topic: string;
  message: string;
}
