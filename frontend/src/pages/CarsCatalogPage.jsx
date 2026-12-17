import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Car, Filter, RotateCcw, Search } from 'lucide-react';
import CarCard from '../components/CarCard';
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

const CATEGORY_COPY = {
  new: {
    eyebrow: '2025 – 2026 Lineup',
    title: 'New Luxury & Performance Cars',
    subtitle: 'Factory-fresh flagship sedans, performance coupes, and commanding SUVs.',
  },
  used: {
    eyebrow: '210-Point Inspected',
    title: 'Certified Pre-Owned Icons',
    subtitle: 'Single-owner provenance, verified service dossiers, and APEX Platinum warranty.',
  },
  electric: {
    eyebrow: 'Zero-Emission Velocity',
    title: 'Electric & Future Mobility',
    subtitle: '800-volt architecture, instant torque, and whisper-quiet grand touring.',
  },
  all: {
    eyebrow: 'Complete Showroom Floor',
    title: 'All Curated Vehicles',
    subtitle: 'Browse our complete international dealership inventory across all 9 brands.',
  },
};

export default function CarsCatalogPage({ onOpenTestDrive }) {
  const { category = 'all' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'all');
  const [fuel, setFuel] = useState('all');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const paramBrand = searchParams.get('brand');
    if (paramBrand) setBrand(paramBrand);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    carService
      .getAll({
        category: category === 'all' ? undefined : category,
        brand: brand === 'all' ? undefined : brand,
        fuel: fuel === 'all' ? undefined : fuel,
        search: search.trim() || undefined,
        sort: sort === 'featured' ? undefined : sort,
      })
      .then((res) => setCars(res.cars || []))
      .catch(() => setCars([]))
      .finally(() => setLoading(false));
  }, [category, brand, fuel, search, sort]);

  const copy = CATEGORY_COPY[category] || CATEGORY_COPY.all;

  const handleReset = () => {
    setSearch('');
    setBrand('all');
    setFuel('all');
    setSort('featured');
    setSearchParams({});
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 pb-8 border-b border-white/10">
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
            {copy.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
            {copy.title}
          </h1>
          <p className="text-zinc-400 mt-3 max-w-2xl text-sm sm:text-base">{copy.subtitle}</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#121216] border border-white/10 rounded-2xl p-5 mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search model, brand, engine..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D91E2A]"
            />
          </div>

          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D91E2A]"
          >
            <option value="all">All Brands (9)</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D91E2A]"
          >
            <option value="all">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
          </select>

          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D91E2A]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="year_desc">Newest Year</option>
            </select>
            <button
              type="button"
              onClick={handleReset}
              title="Reset Filters"
              className="p-2.5 rounded-xl bg-[#09090B] border border-white/15 text-zinc-400 hover:text-white hover:border-[#D91E2A] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Count */}
        <div className="flex items-center justify-between mb-6 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-[#D91E2A]" />
            Showing <strong className="text-white font-mono-tech">{cars.length}</strong> vehicles
          </span>
          {brand !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-[#D91E2A]/15 border border-[#D91E2A]/40 text-white">
              Brand: {brand}
            </span>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-96 rounded-2xl bg-[#121216] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-20 bg-[#121216] rounded-2xl border border-white/10">
            <Car className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <h2 className="font-display text-xl font-bold text-white">No Vehicles Found</h2>
            <p className="text-sm text-zinc-400 mt-1">
              Try adjusting your search query or clearing active brand/fuel filters.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-6 py-2.5 rounded-xl bg-[#D91E2A] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Show All Vehicles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} onBookTestDrive={onOpenTestDrive} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
