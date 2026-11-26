interface FooterProps {
  onNavigate: (sectionId: string, options?: { partnershipTab?: 'kemitraan' | 'partnership' }) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-1.5 font-display font-extrabold text-xl text-[#12C200]"
            >
              <span>QnC</span>
              <span className="font-bold">Laundry</span>
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              Laundry praktis, hemat & terlengkap dengan jaminan 1 nota 1 mesin,
              perekaman pakaian anti tertukar, dan gratis antar jemput.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12C200] hover:bg-[#0FA800] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <i className="ri-truck-line" aria-hidden="true" />
                <span>Pesan Jemput Gratis</span>
              </button>
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('kontak');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-medium transition-colors"
              >
                <i className="ri-whatsapp-line text-[#12C200]" aria-hidden="true" />
                <span>Hubungi CS</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white">
              Navigasi
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#layanan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('layanan');
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Layanan
                </a>
              </li>
              <li>
                <a
                  href="#keunggulan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('keunggulan');
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Keunggulan
                </a>
              </li>
              <li>
                <a
                  href="#testimoni"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('testimoni');
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Testimoni
                </a>
              </li>
            </ul>
          </div>

          {/* Outlet & Business */}
          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-sm text-white">
              Cabang & Kemitraan
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href="#lokasi"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('lokasi');
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Lokasi Outlet Terdekat
                </a>
              </li>
              <li>
                <a
                  href="#partnership"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('partnership', { partnershipTab: 'partnership' });
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Partnership B2B (Hotel & Kos)
                </a>
              </li>
              <li>
                <a
                  href="#kemitraan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('partnership', { partnershipTab: 'kemitraan' });
                  }}
                  className="hover:text-[#12C200] transition-colors"
                >
                  Kemitraan Franchise Gerai
                </a>
              </li>
              <li className="pt-1 flex items-center gap-2 text-xs text-slate-400">
                <i className="ri-mail-line text-[#12C200]" aria-hidden="true" />
                <span>halo@qnclaundry.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} QnC Laundry Indonesia. Seluruh hak cipta dilindungi.</p>
          <p>Layanan Pelanggan Online 24 Jam · #AntiTertukar</p>
        </div>
      </div>
    </footer>
  );
}
