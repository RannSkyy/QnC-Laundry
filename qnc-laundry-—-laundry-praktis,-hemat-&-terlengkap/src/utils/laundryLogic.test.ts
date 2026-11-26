import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderEstimate,
  filterOutlets,
  formatRupiah,
  isValidEmail,
  isValidIndonesianPhone,
  paginateItems,
  validateBookingForm,
  validateContactForm,
} from './laundryLogic';
import type { OutletLocation } from '../types/laundry';

test('formatRupiah formats Indonesian currency cleanly', () => {
  assert.equal(formatRupiah(7000), 'Rp 7.000');
  assert.equal(formatRupiah(125000), 'Rp 125.000');
  assert.equal(formatRupiah(0), 'Rp 0');
});

test('calculateOrderEstimate enforces minOrder and calculates express surcharge', () => {
  const regular = calculateOrderEstimate({ basePrice: 7000, minOrder: 3 }, 2, false);
  assert.equal(regular.billableQuantity, 3);
  assert.equal(regular.subtotal, 21000);
  assert.equal(regular.expressFee, 0);
  assert.equal(regular.deliveryFee, 0);
  assert.equal(regular.total, 21000);

  const express = calculateOrderEstimate({ basePrice: 10000, minOrder: 1 }, 4, true);
  assert.equal(express.billableQuantity, 4);
  assert.equal(express.subtotal, 40000);
  assert.equal(express.expressFee, 20000);
  assert.equal(express.total, 60000);
});

test('phone and email validators accept valid Indonesian formats and reject bad inputs', () => {
  assert.equal(isValidIndonesianPhone('081234567890'), true);
  assert.equal(isValidIndonesianPhone('+62 812-3456-7890'), true);
  assert.equal(isValidIndonesianPhone('12345'), false);

  assert.equal(isValidEmail('pelanggan@qnclaundry.id'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});

test('validateBookingForm catches missing fields and passes valid payload', () => {
  const bad = validateBookingForm(
    {
      name: '',
      whatsapp: '081',
      address: 'Jl',
      outletId: 'jkt-1',
      serviceId: 'kiloan',
      quantity: 1,
      isExpress: false,
      pickupSlot: '',
      notes: '',
    },
    3
  );
  assert.ok(bad.name);
  assert.ok(bad.whatsapp);
  assert.ok(bad.address);
  assert.ok(bad.quantity);
  assert.ok(bad.pickupSlot);

  const good = validateBookingForm(
    {
      name: 'Budi Santoso',
      whatsapp: '081298765432',
      address: 'Jl. Kemang Raya No. 45, Jakarta Selatan',
      outletId: 'jkt-1',
      serviceId: 'kiloan',
      quantity: 5,
      isExpress: false,
      pickupSlot: '09:00 - 12:00 WIB',
      notes: '',
    },
    3
  );
  assert.deepEqual(good, {});
});

test('validateContactForm validates required fields and optional whatsapp', () => {
  const bad = validateContactForm({
    fullName: 'A',
    email: 'nope',
    whatsapp: '123',
    topic: '',
    message: 'Halo',
  });
  assert.ok(bad.fullName);
  assert.ok(bad.email);
  assert.ok(bad.whatsapp);
  assert.ok(bad.topic);
  assert.ok(bad.message);

  const good = validateContactForm({
    fullName: 'Siti Rahma',
    email: 'siti@example.com',
    whatsapp: '081355551234',
    topic: 'Informasi Layanan',
    message: 'Saya ingin menanyakan harga cuci jas dan bedcover.',
  });
  assert.deepEqual(good, {});
});

test('paginateItems clamps bounds and slices deterministically', () => {
  const list = [1, 2, 3, 4, 5];
  const p1 = paginateItems(list, 1, 2);
  assert.deepEqual(p1.items, [1, 2]);
  assert.equal(p1.totalPages, 3);

  const pClamped = paginateItems(list, 99, 2);
  assert.equal(pClamped.currentPage, 3);
  assert.deepEqual(pClamped.items, [5]);
});

test('filterOutlets filters by city and search query', () => {
  const outlets: OutletLocation[] = [
    {
      id: '1',
      name: 'QnC Kemang',
      city: 'Jakarta',
      address: 'Jl. Kemang Selatan 12',
      hours: '07:00 - 21:00',
      phone: '0811111111',
      services: ['kiloan'],
    },
    {
      id: '2',
      name: 'QnC Dago',
      city: 'Bandung',
      address: 'Jl. Ir. H. Juanda 88',
      hours: '07:00 - 21:00',
      phone: '0822222222',
      services: ['kiloan', 'sepatu-tas'],
    },
  ];

  assert.equal(filterOutlets(outlets, 'Semua', '').length, 2);
  assert.equal(filterOutlets(outlets, 'Bandung', '').length, 1);
  assert.equal(filterOutlets(outlets, 'Semua', 'Kemang')[0].id, '1');
});
