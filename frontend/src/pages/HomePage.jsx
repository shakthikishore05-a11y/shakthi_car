import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  Car,
  CheckCircle2,
  ChevronRight,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import CarCard from '../components/CarCard';
import EMICalculator from '../components/EMICalculator';
import TestDriveForm from '../components/TestDriveForm';
import { carService } from '../services/api';

const BRANDS = [
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Toyota',
  'Hyundai',
  'Kia',
  'Tata',
  'Mahindra',
  'Honda',
];

const CATEGORIES = [
  { key: 'all', label: 'All Vehicles' },
  { key: 'new', label: 'New Cars' },
  { key: 'used', label: 'Used Cars' },
  { key: 'electric', label: 'Electric Cars' },
];

export default function HomePage({ onOpenTestDrive }) {
  const [cars, setCars] = useState([]);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    carService
      .getAll()
      .then((res) => {
        const list = res.cars || [];
        setCars(list);
        setFeaturedCars(list.filter((c) => c.featured).slice(0, 6));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filteredCars = cars.filter((car) => {
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    const matchesBrand =
      selectedBrand === 'all' || car.brand.toLowerCase() === selectedBrand.toLowerCase();
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      car.brand.toLowerCase().includes(q) ||
      car.model.toLowerCase().includes(q) ||
      car.fuel_type.toLowerCase().includes(q);
    return matchesCategory && matchesBrand && matchesSearch;
  });

  const scrollToCollection = () => {
    const el = document.getElementById('showroom-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#09090B]">
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/mercedes-amg.jpg"
            alt="APEX MOTORS Luxury Showroom Flagship"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/80 to-[#09090B]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-black/50" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D91E2A] to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#D91E2A] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-200">
                International Flagship Dealership
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.03]">
              DRIVE YOUR <span className="text-[#D91E2A]">DREAM</span>
            </h1>

            <p className="text-lg sm:text-2xl text-zinc-200 font-light tracking-wide max-w-2xl">
              Discover Excellence. Experience Performance.
            </p>

            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Curated new releases, 210-point certified pre-owned icons, and flagship electric
              performance vehicles across 9 world-class automotive marques.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToCollection}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.18em] transition-all shadow-xl shadow-[#D91E2A]/30 pulse-red-glow cursor-pointer"
              >
                Explore Cars
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTestDrive(null)}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-white text-[#09090B] hover:bg-zinc-200 text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#D91E2A]" />
                Book a Test Drive
              </button>
            </div>

            {/* Showroom Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 mt-8 border-t border-white/15 max-w-xl">
              <div>
                <p className="font-mono-tech text-2xl sm:text-3xl font-bold text-white">9+</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">Global Marques</p>
              </div>
              <div>
                <p className="font-mono-tech text-2xl sm:text-3xl font-bold text-white">210-Pt</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">Certified Check</p>
              </div>
              <div>
                <p className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#D91E2A]">99.4%</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">Client Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND PORTFOLIO STRIP */}
      <section className="py-10 bg-[#050507] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-400">
              Authorized & Curated Marques
            </span>
            <Link
              to="/cars/all"
              className="text-xs font-semibold text-[#D91E2A] hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              View Full Inventory <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => navigate(`/cars/all?brand=${encodeURIComponent(brand)}`)}
                className="py-3 px-2 rounded-xl bg-[#121216] border border-white/10 hover:border-[#D91E2A] hover:bg-[#D91E2A]/10 text-xs font-display font-bold tracking-wider text-zinc-200 hover:text-white transition-all cursor-pointer text-center"
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED MODELS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A] inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Curated Spotlight
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Featured Showroom Icons
            </h2>
          </div>
          <Link
            to="/cars/new"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 hover:border-[#D91E2A] text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors self-start md:self-auto"
          >
            Explore New Arrivals <ArrowRight className="w-4 h-4 text-[#D91E2A]" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-96 rounded-2xl bg-[#121216] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} onBookTestDrive={onOpenTestDrive} />
            ))}
          </div>
        )}
      </section>

      {/* INTERACTIVE SHOWROOM COLLECTION WITH SEARCH & FILTER */}
      <section
        id="showroom-collection"
        className="py-20 bg-[#050507] border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
                Complete Inventory
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Explore Our Car Collection
              </h2>
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search brand, model, fuel..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#121216] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D91E2A]"
                />
              </div>

              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-[#121216] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D91E2A]"
              >
                <option value="all">All Brands</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-[#D91E2A] text-white shadow-lg shadow-[#D91E2A]/25'
                    : 'bg-[#121216] text-zinc-400 border border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <span className="ml-auto text-xs font-mono-tech text-zinc-400">
              Showing {filteredCars.length} {filteredCars.length === 1 ? 'Vehicle' : 'Vehicles'}
            </span>
          </div>

          {filteredCars.length === 0 ? (
            <div className="text-center py-16 bg-[#121216] rounded-2xl border border-white/10">
              <Car className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
              <p className="text-white font-semibold">No vehicles match your filter criteria.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedBrand('all');
                }}
                className="mt-4 px-5 py-2 rounded-lg bg-[#D91E2A] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} onBookTestDrive={onOpenTestDrive} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LUXURY SHOWROOM PILLARS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
            The APEX Standard
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Crafted Beyond Dealership Expectations
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: '210-Point Master Certification',
              desc: 'Every pre-owned and new showcase vehicle undergoes telemetry diagnostics, paint-depth verification, and chassis calibration.',
            },
            {
              icon: Zap,
              title: 'Next-Gen EV Concierge',
              desc: 'Dedicated high-voltage specialists guiding range planning, home wallbox installation, and priority fast-charging access.',
            },
            {
              icon: Award,
              title: 'Bespoke Finance & Delivery',
              desc: '45-minute priority loan underwriting, tailored lease structures, and enclosed flatbed doorstep delivery nationwide.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-8 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#D91E2A]/60 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D91E2A]/15 border border-[#D91E2A]/40 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-[#D91E2A]" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{pillar.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* EMI CALCULATOR + TEST DRIVE SPLIT */}
      <section className="py-20 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <EMICalculator initialPrice={5450000} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#121216] border border-white/10 rounded-3xl p-6 sm:p-10">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
                Private Driving Experience
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Reserve Your Seat Behind the Wheel
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Select any model from our showroom floor. Our specialist will prepare the vehicle
                to your preferred drive mode at our Worli pavilion or deliver it directly to your
                residence.
              </p>
              <ul className="space-y-3 text-sm text-zinc-300">
                {[
                  'Dedicated 45-minute curated coastal & expressway route',
                  'Instant side-by-side model comparison available',
                  'Zero-obligation trade-in valuation during your visit',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D91E2A] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex items-center gap-2 text-xs text-zinc-400">
                <div className="flex text-[#D91E2A]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span>Rated 4.9/5 by 1,800+ luxury buyers</span>
              </div>
            </div>
            <div className="lg:col-span-7 bg-[#09090B] border border-white/10 rounded-2xl p-6 sm:p-8">
              <TestDriveForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
