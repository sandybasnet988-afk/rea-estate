import { useMemo, useState } from "react";
import { PROPERTIES, CITIES, TESTIMONIALS, type Property } from "./data";

/* ============== ICONS (custom stroke icons) ============== */
const Icon = {
  Search: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
    </svg>
  ),
  Bed: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M2 9V20M2 13h20v5M22 13V9a3 3 0 0 0-3-3H10v3" /><circle cx="6" cy="11" r="2" />
    </svg>
  ),
  Bath: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.5 1V14h16" /><path d="M4 14v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /><path d="M6 22h12" />
    </svg>
  ),
  Area: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
    </svg>
  ),
  Pin: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Phone: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  ),
  Whatsapp: (p: any) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24Zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l.36.572-1.001 3.65 3.74-.98Zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413Z" />
    </svg>
  ),
  Check: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Star: (p: any) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Sparkle: (p: any) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2l2.4 6.4L20.8 11l-6.4 2.6L12 20l-2.4-6.4L3.2 11l6.4-2.6L12 2zM19 14l1 2.5L22.5 17.5 20 18.5 19 21l-1-2.5L15.5 17.5 18 16.5 19 14zM5 3l.8 1.8L7.6 5.6 5.8 6.4 5 8.2 4.2 6.4 2.4 5.6 4.2 4.8 5 3z" />
    </svg>
  ),
  Shield: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
    </svg>
  ),
  MapPin: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Coin: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" /><path d="M12 7v10M9 9h4.5a2.5 2.5 0 0 1 0 5H9" />
    </svg>
  ),
  Bank: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 10h18M5 10v8M19 10v8M9 10v8M15 10v8M3 10l9-6 9 6" />
    </svg>
  ),
  Doc: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" />
    </svg>
  ),
  PhoneMobile: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" />
    </svg>
  ),
  Heart: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  ArrowRight: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  Close: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  Menu: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  ),
  TrendUp: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="m3 17 6-6 4 4 8-8M14 7h7v7" />
    </svg>
  ),
};

/* ============== LOGO ============== */
const Logo = ({ size = 52 }: { size?: number }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#BE123C" />
        <stop offset="50%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#1E40AF" />
      </linearGradient>
      <linearGradient id="logoDoor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#E11D48" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="18" fill="url(#logoGrad)" />
    <path d="M14 32 32 18 50 32v18a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V32z" fill="white" />
    <path d="M28 54V40h8v14" fill="url(#logoDoor)" />
    <circle cx="38" cy="46" r="1.2" fill="white" />
  </svg>
);

/* ============== HEADER ============== */
function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-50 bg-white/75 backdrop-blur-2xl border-b border-slate-200/60">
      <div className="max-w-[1140px] mx-auto px-4 h-[78px] flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3.5 min-w-0">
          <div className="relative">
            <Logo />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <strong className="text-[1.2rem] gradient-text-cool">GharNepal</strong>
            <span className="text-[0.74rem] text-slate-500 font-medium">घर • जग्गा • अपार्टमेन्ट</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          <a href="#features" className="nav-link">Features</a>
          <a href="#listings" className="nav-link">Listings</a>
          <a href="#calculator" className="nav-link">EMI Calculator</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#" className="btn btn-ghost">नेपाली</a>
          <a href="#" className="btn btn-primary">
            <Icon.Sparkle className="w-4 h-4" /> Post Property
          </a>
        </nav>

        <button onClick={onMenu} className="lg:hidden w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-50 to-blue-50 grid place-items-center text-slate-700" aria-label="Menu">
          <Icon.Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`lg:hidden fixed inset-0 z-[60] transition ${open ? "visible" : "invisible"}`}>
      <div className={`absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl p-6 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <strong className="text-lg gradient-text-cool">GharNepal</strong>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl bg-slate-100 grid place-items-center"><Icon.Close className="w-4 h-4" /></button>
        </div>
        <nav className="flex flex-col gap-1">
          {[
            ["Features", "#features"],
            ["Listings", "#listings"],
            ["EMI Calculator", "#calculator"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={onClose} className="px-4 py-3 rounded-xl hover:bg-slate-50 font-medium text-slate-700">{label}</a>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <a href="#" className="btn btn-outline justify-start">नेपाली</a>
          <a href="#" className="btn btn-primary justify-start"><Icon.Sparkle className="w-4 h-4" /> Post Property</a>
        </div>
      </div>
    </div>
  );
}

/* ============== HERO ============== */
function Hero({
  filters, setFilters, onSearch,
}: {
  filters: { location: string; type: string; purpose: string; keyword: string };
  setFilters: (f: any) => void;
  onSearch: () => void;
}) {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "var(--gradient)" }}>
      {/* Animated mesh + grid */}
      <div className="absolute inset-0 bg-mesh opacity-95" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Floating decorative orbs */}
      <div className="absolute top-20 right-[8%] w-32 h-32 rounded-full bg-amber-400/30 blur-3xl float-slow" />
      <div className="absolute bottom-10 left-[5%] w-40 h-40 rounded-full bg-rose-500/30 blur-3xl float-slower" />
      <div className="absolute top-1/2 right-[20%] w-24 h-24 rounded-full bg-blue-400/30 blur-2xl float-slow" />

      {/* Decorative mountain silhouette */}
      <svg className="absolute bottom-0 left-0 right-0 w-full opacity-20" viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ height: 160 }}>
        <path d="M0,160 L120,80 L240,140 L360,60 L480,120 L600,40 L720,100 L840,50 L960,130 L1080,70 L1200,110 L1320,60 L1440,140 L1440,200 L0,200 Z" fill="white" />
      </svg>

      <div className="relative max-w-[1140px] mx-auto px-4 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            🇳🇵 Designed for the Nepali Real Estate Market
          </div>
          <h1 className="mt-6 font-extrabold tracking-tight leading-[1.02]" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
            Find your perfect <span className="gradient-text">घर</span><br />
            in Nepal
          </h1>
          <p className="mt-5 text-white/80 max-w-[580px] text-[1.05rem] leading-relaxed">
            A beautiful, modern property marketplace — buy, rent, and sell houses,
            land, apartments, and commercial spaces with trust, speed, and a premium experience.
          </p>

          {/* Search card */}
          <form
            onSubmit={(e) => { e.preventDefault(); onSearch(); }}
            className="mt-8 glass rounded-[28px] p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.4fr_auto] gap-2.5 shimmer-border"
          >
            <div className="field">
              <label>Location</label>
              <select value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })}>
                <option value="all">All Nepal</option>
                <option value="jhapa">Jhapa</option>
                <option value="kathmandu">Kathmandu</option>
                <option value="pokhara">Pokhara</option>
                <option value="lalitpur">Lalitpur</option>
                <option value="chitwan">Chitwan</option>
              </select>
            </div>
            <div className="field">
              <label>Property Type</label>
              <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
                <option value="all">All Types</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="land">Land</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <div className="field">
              <label>Purpose</label>
              <select value={filters.purpose} onChange={(e) => setFilters({ ...filters, purpose: e.target.value })}>
                <option value="all">Buy / Rent</option>
                <option value="sale">Buy</option>
                <option value="rent">Rent</option>
              </select>
            </div>
            <div className="field">
              <label>Keyword</label>
              <input
                type="text"
                placeholder="e.g. Birtamod, 2 BHK, land"
                value={filters.keyword}
                onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-accent">
              <Icon.Search className="w-4 h-4" /> Search
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Jhapa", "Kathmandu", "Pokhara", "Birtamod", "Apartment", "Land"].map((t) => (
              <span key={t} className="chip">📍 {t}</span>
            ))}
          </div>
        </div>

        {/* Spotlight card with floating illustration */}
        <div className="relative fade-up" style={{ animationDelay: ".15s" }}>
          <div className="glass rounded-[28px] p-6 relative overflow-hidden">
            {/* Decorative sun */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br from-amber-300 to-rose-400 opacity-40 blur-2xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-semibold">
                <Icon.Sparkle className="w-3.5 h-3.5 text-amber-300" /> Featured in Jhapa
              </div>
              <h3 className="mt-3 text-2xl font-bold">Modern Family House</h3>
              <p className="text-white/75 mt-1.5 flex items-center gap-1.5">
                <Icon.Pin className="w-4 h-4" /> Birtamod, Jhapa • 4 Beds • 3 Baths • Parking
              </p>

              {/* Mini image preview */}
              <div className="mt-4 rounded-2xl overflow-hidden border border-white/15">
                <img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop" alt="" className="w-full h-40 object-cover" />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <div className="text-3xl font-extrabold gradient-text">NPR 2.85 Cr</div>
                  <div className="text-xs text-white/60 mt-0.5">≈ Rs. 28,50,000</div>
                </div>
                <a href="#listings" className="btn btn-accent">
                  View <Icon.ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Metric cards */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              ["2,500+", "Verified Listings", "🏠"],
              ["75+", "Trusted Agents", "🤝"],
              ["25+", "Cities Covered", "📍"],
              ["24/7", "Support", "💬"],
            ].map(([n, l, e]) => (
              <div key={l} className="bg-white/95 backdrop-blur text-slate-900 rounded-2xl p-4 shadow-xl border border-white/40">
                <div className="flex items-center justify-between">
                  <strong className="text-[1.4rem] gradient-text-cool">{n}</strong>
                  <span className="text-xl">{e}</span>
                </div>
                <span className="text-slate-500 text-xs font-medium">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== STATS ============== */
function Stats() {
  const items = [
    { n: "1,280", l: "Properties for sale", icon: "🏘️", color: "from-rose-500 to-pink-500" },
    { n: "620", l: "Rental homes live", icon: "🔑", color: "from-blue-500 to-indigo-500" },
    { n: "98%", l: "Verified agents", icon: "✅", color: "from-emerald-500 to-teal-500" },
    { n: "NPR 35L+", l: "Avg. yearly volume", icon: "📈", color: "from-amber-500 to-orange-500" },
  ];
  return (
    <div className="max-w-[1140px] mx-auto px-4 -mt-10 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <div key={it.l} className="bg-white rounded-3xl p-6 border border-slate-100 fade-up shadow-lg hover:shadow-2xl transition-shadow" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${it.color} grid place-items-center text-2xl mb-3 shadow-lg`}>
              {it.icon}
            </div>
            <strong className="block text-[1.8rem] mb-1 gradient-text-cool">{it.n}</strong>
            <p className="text-slate-500 text-sm m-0">{it.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============== FEATURES ============== */
function Features() {
  const features = [
    { icon: <Icon.Shield className="w-6 h-6" />, title: "Verified Listings", desc: "Reduce fake ads with verified properties, ownership checks, and trusted agent badges.", color: "from-rose-500 to-pink-500" },
    { icon: <Icon.MapPin className="w-6 h-6" />, title: "Local Area Search", desc: "Search by city, municipality, ward, or popular areas like Birtamod and Lakeside.", color: "from-blue-500 to-indigo-500" },
    { icon: <Icon.Coin className="w-6 h-6" />, title: "NPR Pricing", desc: "Display prices in lakh, crore, and monthly rent for a natural Nepali market feel.", color: "from-amber-500 to-orange-500" },
    { icon: <Icon.Bank className="w-6 h-6" />, title: "EMI / Loan Support", desc: "Calculate monthly installments and compare loan affordability instantly.", color: "from-emerald-500 to-teal-500" },
    { icon: <Icon.Doc className="w-6 h-6" />, title: "Legal & Documentation", desc: "Legal verification, tax support, land map info, and buyer confidence.", color: "from-purple-500 to-fuchsia-500" },
    { icon: <Icon.PhoneMobile className="w-6 h-6" />, title: "Mobile First Design", desc: "Optimized for Nepali users browsing from mobile devices and social media.", color: "from-cyan-500 to-sky-500" },
  ];
  return (
    <section id="features" className="py-24 relative">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-50/30 to-transparent pointer-events-none" />

      <div className="relative max-w-[1140px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-bold mb-4">
              <Icon.Sparkle className="w-3.5 h-3.5" /> WHY GHARNEPAL
            </div>
            <h2 className="font-bold tracking-tight m-0 leading-tight" style={{ fontSize: "clamp(30px, 4vw, 46px)" }}>
              Built for Nepal's <span className="gradient-text-cool">property market</span>
            </h2>
            <p className="text-slate-500 mt-3 max-w-[620px]">
              A premium interface with local trust, clean search experience, bilingual feel,
              and features buyers, sellers, and agents actually need.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div key={f.title} className="feature-card bg-white rounded-3xl p-7 border border-slate-100 fade-up" style={{ boxShadow: "0 12px 32px -12px rgba(15,23,42,0.10)", animationDelay: `${i * 0.06}s` }}>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} grid place-items-center text-white mb-5 shadow-lg`}>
                {f.icon}
              </div>
              <h3 className="font-semibold text-[1.15rem] m-0">{f.title}</h3>
              <p className="text-slate-500 mt-2 mb-0 leading-relaxed">{f.desc}</p>
              <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] opacity-0 group-hover:opacity-100 transition">
                Learn more <Icon.ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            <span className="text-xs font-bold tracking-widest text-slate-400">EXPLORE BY CITY</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CITIES.map((c, i) => (
              <a key={c.name} href="#listings" className="city-card bg-white rounded-3xl p-5 border border-slate-100 text-center font-semibold fade-up" style={{ boxShadow: "0 8px 24px -12px rgba(15,23,42,0.10)", animationDelay: `${i * 0.05}s` }}>
                <div className="relative inline-block">
                  <div className="text-4xl mb-2">{c.emoji}</div>
                  <span className="absolute -inset-2 rounded-full bg-gradient-to-br from-rose-200/50 to-blue-200/50 blur-lg -z-10" />
                </div>
                {c.name}
                <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 text-xs">
                  {c.count} listings
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== PROPERTY CARD ============== */
function PropertyCard({ p }: { p: Property }) {
  return (
    <article className="property-card bg-white rounded-[26px] overflow-hidden border border-slate-100 flex flex-col" style={{ boxShadow: "0 12px 32px -16px rgba(15,23,42,0.15)" }}>
      <div className="property-image relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img src={p.image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
        {/* Top gradient overlay always visible */}
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/40 to-transparent" />

        <span className={`absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full text-xs font-bold text-white backdrop-blur-md ${p.purpose === "sale" ? "bg-rose-500/90" : "bg-blue-600/90"}`}>
          For {p.purpose === "sale" ? "Sale" : "Rent"}
        </span>
        {p.verified && (
          <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full text-[10px] font-bold text-white bg-emerald-500/90 backdrop-blur-md flex items-center gap-1">
            <Icon.Check className="w-3 h-3" /> Verified
          </span>
        )}
        {/* Heart favorite */}
        <button className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur grid place-items-center text-slate-700 hover:text-rose-500 transition" aria-label="Save">
          <Icon.Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-semibold text-[1.05rem] m-0 leading-snug">{p.title}</h3>
          <div className="text-right flex-shrink-0">
            <strong className="text-[var(--primary)] whitespace-nowrap text-[1.05rem] block leading-tight">{p.price}</strong>
            {p.purpose === "rent" && <span className="text-[10px] text-slate-400 font-medium">/ month</span>}
          </div>
        </div>
        <div className="mt-1.5 text-slate-500 text-sm flex items-center gap-1">
          <Icon.Pin className="w-3.5 h-3.5 text-[var(--primary)]" /> {p.location}
        </div>
        <div className="divider-gradient my-3.5" />
        <div className="flex flex-wrap gap-2">
          {p.beds > 0 && (
            <span className="px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 bg-blue-50 text-blue-700 font-semibold">
              <Icon.Bed className="w-3.5 h-3.5" /> {p.beds} Beds
            </span>
          )}
          {p.baths > 0 && (
            <span className="px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 bg-rose-50 text-rose-700 font-semibold">
              <Icon.Bath className="w-3.5 h-3.5" /> {p.baths} Baths
            </span>
          )}
          <span className="px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 bg-amber-50 text-amber-700 font-semibold">
            <Icon.Area className="w-3.5 h-3.5" /> {p.area}
          </span>
        </div>
        <div className="mt-auto pt-4 grid grid-cols-2 gap-2.5">
          <a href="#" className="btn btn-secondary text-sm" style={{ padding: "10px 14px" }}>View Details</a>
          <a href="tel:+9779800000000" className="btn btn-outline text-sm" style={{ padding: "10px 14px" }}>
            <Icon.Phone className="w-3.5 h-3.5" /> Call
          </a>
        </div>
      </div>
    </article>
  );
}

/* ============== LISTINGS ============== */
function Listings({
  filters, setFilters,
}: {
  filters: { location: string; type: string; purpose: string; keyword: string };
  setFilters: (f: any) => void;
}) {
  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchType = filters.type === "all" || p.type === filters.type;
      const matchLocation = filters.location === "all" || p.city === filters.location;
      const matchPurpose = filters.purpose === "all" || p.purpose === filters.purpose;
      const kw = filters.keyword.trim().toLowerCase();
      const matchKeyword = !kw || p.keywords.includes(kw) || p.location.toLowerCase().includes(kw) || p.title.toLowerCase().includes(kw);
      return matchType && matchLocation && matchPurpose && matchKeyword;
    });
  }, [filters]);

  const types = [
    { v: "all", l: "All", e: "✨" },
    { v: "house", l: "Houses", e: "🏠" },
    { v: "apartment", l: "Apartments", e: "🏢" },
    { v: "land", l: "Land", e: "🌳" },
    { v: "commercial", l: "Commercial", e: "🏪" },
  ];

  return (
    <section id="listings" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-50 to-transparent pointer-events-none" />

      <div className="relative max-w-[1140px] mx-auto px-4">
        <div className="flex flex-col gap-5 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-4">
                <Icon.Sparkle className="w-3.5 h-3.5" /> FEATURED PROPERTIES
              </div>
              <h2 className="font-bold tracking-tight m-0 leading-tight" style={{ fontSize: "clamp(30px, 4vw, 46px)" }}>
                Discover <span className="gradient-text-cool">handpicked</span> listings
              </h2>
              <p className="text-slate-500 mt-3">
                Beautiful property cards with filtering for house, apartment, land, and commercial spaces.
              </p>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-blue-600 grid place-items-center text-white">
                <Icon.TrendUp className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Showing</div>
                <div className="font-bold text-slate-900">{filtered.length} properties</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-8">
          {types.map((t) => (
            <button
              key={t.v}
              className={`filter-btn ${filters.type === t.v ? "active" : ""}`}
              onClick={() => setFilters({ ...filters, type: t.v })}
            >
              <span>{t.e}</span> {t.l}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100" style={{ boxShadow: "var(--shadow)" }}>
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-rose-100 to-blue-100 grid place-items-center text-4xl mb-4">🏚️</div>
            <h3 className="font-semibold text-xl mb-1">No properties match your filters</h3>
            <p className="text-slate-500">Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <div key={p.id} className="fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <PropertyCard p={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ============== EMI CALCULATOR ============== */
function EMICalculator() {
  const [price, setPrice] = useState(15000000);
  const [down, setDown] = useState(3000000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(20);

  const principal = price - down;
  const monthlyRate = rate / 12 / 100;
  const n = years * 12;
  const emi = principal > 0 && monthlyRate > 0 && n > 0
    ? (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
    : 0;
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  const fmt = (v: number) => "NPR " + Math.round(v).toLocaleString("en-IN");

  // Donut chart percentages
  const interestPct = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
  const principalPct = 100 - interestPct;
  const C = 2 * Math.PI * 56;
  const dashPrincipal = (principalPct / 100) * C;
  const dashInterest = (interestPct / 100) * C;

  return (
    <section id="calculator" className="py-24 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-rose-100/40 via-amber-100/30 to-blue-100/40 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1140px] mx-auto px-4 grid lg:grid-cols-2 gap-6 items-center">
        <div className="rounded-[32px] p-8 lg:p-10 text-white relative overflow-hidden" style={{ background: "var(--gradient)", boxShadow: "0 30px 60px -20px rgba(15,23,42,0.4)" }}>
          {/* Decorative pattern */}
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-amber-400/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-rose-500/30 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold mb-5">
              <Icon.Bank className="w-3.5 h-3.5" /> EMI CALCULATOR
            </div>
            <h3 className="font-bold m-0 text-3xl lg:text-4xl leading-tight">
              Plan your home <span className="gradient-text">loan easily</span>
            </h3>
            <p className="text-white/80 mt-3 mb-6">
              Estimate your monthly payment before contacting the seller or bank.
              Built specifically for the Nepali real estate market.
            </p>
            <div className="grid gap-3">
              {[
                "Works with property price, down payment, interest rate & years",
                "Useful for home loans in NPR (lakh / crore)",
                "Builds trust and increases conversions",
                "Easy to connect later with a real bank API",
              ].map((t) => (
                <span key={t} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-400/30 ring-1 ring-emerald-300/50 grid place-items-center flex-shrink-0">
                    <Icon.Check className="w-3 h-3 text-emerald-200" />
                  </span>
                  <span className="text-white/85">{t}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-7 lg:p-8 border border-slate-100 relative" style={{ boxShadow: "0 30px 60px -20px rgba(15,23,42,0.18)" }}>
          <div className="grid sm:grid-cols-2 gap-3.5">
            <div className="field">
              <label>Property Price</label>
              <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Down Payment</label>
              <input type="number" value={down} onChange={(e) => setDown(Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Interest Rate (%)</label>
              <input type="number" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Loan Period (Years)</label>
              <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value) || 0)} />
            </div>
          </div>

          {/* Donut chart */}
          <div className="mt-6 flex items-center gap-6 p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100">
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                <circle cx="70" cy="70" r="56" fill="none" stroke="#E2E8F0" strokeWidth="14" />
                <circle cx="70" cy="70" r="56" fill="none" stroke="url(#emiGrad)" strokeWidth="14"
                  strokeDasharray={`${dashPrincipal} ${C}`} strokeLinecap="round" />
                <circle cx="70" cy="70" r="56" fill="none" stroke="url(#emiGrad2)" strokeWidth="14"
                  strokeDasharray={`${dashInterest} ${C}`} strokeDashoffset={`${-dashPrincipal}`} strokeLinecap="round" />
                <defs>
                  <linearGradient id="emiGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1E40AF" /><stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient id="emiGrad2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#BE123C" /><stop offset="100%" stopColor="#FB7185" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Monthly</div>
                  <div className="font-extrabold text-slate-900 text-sm">{Math.round(emi).toLocaleString("en-IN")}</div>
                </div>
              </div>
            </div>
            <div className="flex-1 grid gap-2.5 text-sm">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-blue-50">
                <span className="flex items-center gap-2 font-semibold text-blue-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Principal
                </span>
                <span className="font-bold text-blue-900">{fmt(principal)}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-rose-50">
                <span className="flex items-center gap-2 font-semibold text-rose-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Interest
                </span>
                <span className="font-bold text-rose-900">{fmt(totalInterest)}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 text-white">
                <span className="font-semibold">Total Payable</span>
                <span className="font-bold">{fmt(totalPayment)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== TESTIMONIALS ============== */
function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-rose-100/40 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative max-w-[1140px] mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-4">
            ⭐ TESTIMONIALS
          </div>
          <h2 className="font-bold tracking-tight m-0 leading-tight" style={{ fontSize: "clamp(30px, 4vw, 46px)" }}>
            Loved by buyers, agents <span className="gradient-text-cool">& sellers</span>
          </h2>
          <p className="text-slate-500 mt-3">
            Modern design is important, but trust and usability are what make people stay.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className="bg-white rounded-3xl p-7 border border-slate-100 relative fade-up" style={{ boxShadow: "0 12px 32px -16px rgba(15,23,42,0.15)", animationDelay: `${i * 0.1}s` }}>
              {/* Quote mark */}
              <div className="absolute -top-4 left-6 w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-blue-600 grid place-items-center text-white text-xl font-serif shadow-lg">"</div>
              <div className="flex gap-0.5 text-amber-400 mb-3 mt-2">
                {Array.from({ length: 5 }).map((_, idx) => <Icon.Star key={idx} className="w-4 h-4" />)}
              </div>
              <p className="text-slate-600 mb-5 leading-relaxed">{t.text}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-12 h-12 rounded-2xl grid place-items-center text-white font-bold shadow-md" style={{ background: "var(--gradient)" }}>
                  {t.initial}
                </div>
                <div>
                  <strong className="block">{t.name}</strong>
                  <span className="text-slate-500 text-sm">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== CTA ============== */
function CTA() {
  return (
    <section className="py-20">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="rounded-[32px] p-10 lg:p-14 relative overflow-hidden text-white" style={{ background: "var(--gradient)" }}>
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-amber-400/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-rose-500/30 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold mb-4">
                <Icon.Sparkle className="w-3.5 h-3.5 text-amber-300" /> LET'S BUILD TOGETHER
              </div>
              <h3 className="font-bold m-0 text-3xl lg:text-4xl leading-tight">
                Ready to launch your <span className="gradient-text">Nepali real estate</span> website?
              </h3>
              <p className="text-white/80 mt-3 mb-0 max-w-[680px]">
                Expand this into a full marketplace with login, admin panel, property upload,
                agent profiles, map integration, favorites, and payment features.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="btn btn-accent">Launch Project</a>
              <a href="#contact" className="btn btn-ghost">Get Quote</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== FOOTER ============== */
function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 pt-16 pb-7 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-rose-500/10 blur-3xl" />

      <div className="relative max-w-[1140px] mx-auto px-4">
        <div className="grid lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo size={48} />
              <div>
                <strong className="text-white text-lg block gradient-text-cool">GharNepal</strong>
                <span className="text-slate-400 text-sm">Premium Real Estate for Nepal</span>
              </div>
            </div>
            <p className="text-slate-400 mb-5 leading-relaxed">
              A modern property platform for buying, renting, and selling across Nepal.
              Built with a premium design, better trust, and local market features.
            </p>
            <div className="flex gap-2">
              {["📘", "📷", "🐦", "▶️"].map((s, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 grid place-items-center hover:bg-white/10 transition">{s}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="grid gap-2.5">
              {[
                ["Features", "#features"],
                ["Listings", "#listings"],
                ["EMI Calculator", "#calculator"],
                ["Post Property", "#"],
              ].map(([l, h]) => (
                <a key={l} href={h} className="text-slate-300 hover:text-white transition flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-rose-500 group-hover:w-2 transition-all" /> {l}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Top Locations</h4>
            <div className="grid gap-2.5">
              {CITIES.map((c) => (
                <a key={c.name} href="#listings" className="text-slate-300 hover:text-white transition flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-blue-500 group-hover:w-2 transition-all" />
                  {c.emoji} {c.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p className="text-slate-300 mb-4 leading-relaxed">
              📞 <a href="tel:+9779800000000" className="hover:text-white">+977-9800000000</a><br />
              📧 <a href="mailto:hello@gharnepal.com" className="hover:text-white">hello@gharnepal.com</a><br />
              📍 Kathmandu, Nepal
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-wrap gap-2">
              <input type="email" placeholder="Enter your email" className="flex-1 min-w-[200px] px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white outline-none placeholder:text-slate-400 focus:border-rose-500/50" />
              <button type="submit" className="btn btn-accent">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-slate-400 text-sm">
          <div>© 2026 GharNepal. All rights reserved.</div>
          <div className="flex items-center gap-2">
            Made with <span className="text-rose-500">❤</span> for Nepal
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============== FLOATING BUTTONS ============== */
function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-[55] grid gap-3">
      <a href="tel:+9779800000000" title="Call" className="pulse-call w-14 h-14 rounded-2xl grid place-items-center text-white shadow-2xl" style={{ background: "linear-gradient(135deg, #059669, #10B981)" }}>
        <Icon.Phone className="w-6 h-6" />
      </a>
      <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" title="WhatsApp" className="w-14 h-14 rounded-2xl grid place-items-center text-white shadow-2xl" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}>
        <Icon.Whatsapp className="w-6 h-6" />
      </a>
    </div>
  );
}

/* ============== APP ============== */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filters, setFilters] = useState({
    location: "all",
    type: "all",
    purpose: "all",
    keyword: "",
  });

  const handleSearch = () => {
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header onMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Hero filters={filters} setFilters={setFilters} onSearch={handleSearch} />
      <Stats />
      <Features />
      <Listings filters={filters} setFilters={setFilters} />
      <EMICalculator />
      <Testimonials />
      <CTA />
      <Footer />
      <FloatingButtons />
    </>
  );
}