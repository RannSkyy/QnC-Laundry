import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { OUTLET_LOCATIONS, PARTNERSHIP_PROGRAMS } from '../data/laundryData';
import type { OutletLocation } from '../types/laundry';
import { filterOutlets } from '../utils/laundryLogic';
import { SplitTextHeading } from './SplitTextHeading';

interface LocationsAndPartnershipSectionProps {
  activePartnershipTab: 'kemitraan' | 'partnership';
  onChangePartnershipTab: (tab: 'kemitraan' | 'partnership') => void;
  onOrderFromOutlet: (outlet: OutletLocation) => void;
  onInquireTopic: (topic: string) => void;
}

const CITIES = ['Semua', 'Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Tangerang'];

export function LocationsAndPartnershipSection({
  activePartnershipTab,
  onChangePartnershipTab,
  onOrderFromOutlet,
  onInquireTopic,
}: LocationsAndPartnershipSectionProps) {
  const [selectedCity, setSelectedCity] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOutlets = useMemo(
    () => filterOutlets(OUTLET_LOCATIONS, selectedCity, searchQuery),
    [selectedCity, searchQuery]
  );

  const visiblePrograms = useMemo(
    () => PARTNERSHIP_PROGRAMS.filter((p) => p.category === activePartnershipTab),
    [activePartnershipTab]
  );

  return (
    <>
      {/* Lokasi Outlet Section */}
      <section id="lokasi" className="py-16 sm:py-20 bg-slate-50/70 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-semibold text-[#12C200]">
                Jangkauan Antar Jemput Terdekat
              </p>
              <SplitTextHeading
                as="h2"
                text="Lokasi Outlet QnC Laundry"
                className="mt-1.5 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#18181B]"
              />
              <p className="mt-2 text-sm text-slate-500">
                Pilih cabang terdekat untuk penjemputan gratis dan estimasi pengantaran lebih cepat.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <label htmlFor="outlet-search" className="sr-only">
                Cari lokasi atau nama outlet
              </label>
              <i
                className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base"
                aria-hidden="true"
              />
              <input
                id="outlet-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari jalan atau kota..."
                className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200]"
              />
            </div>
          </div>

          {/* City Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter kota outlet"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {CITIES.map((city) => {
              const isActive = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200] ${
                    isActive
                      ? 'bg-[#12C200] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#12C200]/40 hover:text-[#0FA800]'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>

          {filteredOutlets.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center">
              <i className="ri-map-pin-line text-3xl text-slate-400" aria-hidden="true" />
              <p className="mt-2 font-display font-semibold text-slate-800">
                Outlet tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Coba kata kunci lain atau pilih filter Semua kota.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCity('Semua');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#12C200] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredOutlets.map((outlet, idx) => (
                <motion.article
                  key={outlet.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md p-5 flex flex-col justify-between transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#0FA800]">{outlet.city}</span>
                      {outlet.isOpen24h && <span>Online 24 Jam</span>}
                    </div>
                    <h3 className="mt-1.5 font-display font-bold text-base text-[#18181B]">
                      {outlet.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 flex items-start gap-2">
                      <i className="ri-map-pin-2-line text-[#12C200] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{outlet.address}</span>
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 flex items-center gap-2">
                      <i className="ri-time-line text-slate-400 shrink-0" aria-hidden="true" />
                      <span>{outlet.hours}</span>
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {outlet.phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOrderFromOutlet(outlet)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#12C200] hover:bg-[#0FA800] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200]"
                    >
                      <span>Pesan di Sini</span>
                      <i className="ri-arrow-right-line" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Partnership & Kemitraan Section */}
      <section id="partnership" className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <div id="kemitraan" className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-semibold text-[#12C200]">
                Tumbuh Bersama Ekosistem QnC Laundry
              </p>
              <SplitTextHeading
                as="h2"
                text="Program Partnership & Kemitraan"
                className="mt-1.5 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#18181B]"
              />
              <p className="mt-2 text-sm text-slate-500">
                Peluang bisnis franchise gerai laundry modern maupun kerjasama B2B hotel, apartemen, dan kos.
              </p>
            </div>

            {/* Segmented Tab Switcher */}
            <div
              role="tablist"
              aria-label="Pilih program kemitraan atau partnership"
              className="inline-flex items-center p-1 bg-slate-100 rounded-xl self-start md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activePartnershipTab === 'partnership'}
                onClick={() => onChangePartnershipTab('partnership')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activePartnershipTab === 'partnership'
                    ? 'bg-white text-[#18181B] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Partnership B2B
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activePartnershipTab === 'kemitraan'}
                onClick={() => onChangePartnershipTab('kemitraan')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activePartnershipTab === 'kemitraan'
                    ? 'bg-white text-[#18181B] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kemitraan Franchise
              </button>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visiblePrograms.map((program, idx) => (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-50 border border-[#12C200]/25 text-[#12C200] flex items-center justify-center shrink-0">
                      <i className={`${program.iconClass} text-2xl`} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 text-right">
                      {program.estimateLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display font-bold text-lg text-[#18181B]">
                    {program.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                    {program.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {program.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <i
                          className="ri-check-line text-[#12C200] text-base mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onInquireTopic(program.topicValue)}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#12C200] hover:bg-[#0FA800] text-white text-sm font-semibold shadow-sm shadow-green-600/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12C200]"
                  >
                    Ajukan {program.category === 'kemitraan' ? 'Kemitraan' : 'Partnership'}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
