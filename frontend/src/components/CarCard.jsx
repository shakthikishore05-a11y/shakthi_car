import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Fuel, Gauge, Settings2, Sparkles } from 'lucide-react';
import { formatCurrencyINR, resolveImageUrl } from '../services/api';

const categoryBadges = {
  new: { label: 'New Arrival', style: 'bg-[#D91E2A] text-white' },
  used: { label: 'Certified Pre-Owned', style: 'bg-white text-[#09090B]' },
  electric: { label: 'Electric EV', style: 'bg-zinc-900/90 text-white border border-[#D91E2A]' },
};

export default function CarCard({ car, onBookTestDrive }) {
  const badge = categoryBadges[car.category] || categoryBadges.new;

  return (
    <article className="group bg-[#121216] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#D91E2A]/70 transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/40">
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        <img
          src={resolveImageUrl(car.image_url)}
          alt={`${car.year} ${car.brand} ${car.model}`}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] ${badge.style}`}
          >
            {badge.label}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-xs text-white">
            {car.year}
          </span>
        </div>

        {car.featured && (
          <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-[#D91E2A]/50 text-[10px] font-semibold uppercase tracking-widest text-white">
            <Sparkles className="w-3 h-3 text-[#D91E2A]" />
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91E2A]">
              {car.brand}
            </span>
            <span className="text-xs text-zinc-400">{car.stock_status || 'Available'}</span>
          </div>
          <h3 className="font-display text-xl font-bold text-white leading-snug group-hover:text-zinc-100">
            {car.model}
          </h3>
          <p className="mt-2 font-mono-tech text-2xl font-semibold text-white">
            {formatCurrencyINR(car.price)}
            <span className="text-xs font-sans font-normal text-zinc-400 ml-2">Ex-Showroom</span>
          </p>
        </div>

        {/* Telemetry Specs */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-xs">
          <div className="bg-white/[0.03] rounded-lg p-2.5 border border-white/5">
            <div className="flex items-center gap-1 text-zinc-400 mb-1">
              <Fuel className="w-3.5 h-3.5 text-[#D91E2A]" />
              <span>Fuel</span>
            </div>
            <p className="font-semibold text-white truncate">{car.fuel_type}</p>
          </div>

          <div className="bg-white/[0.03] rounded-lg p-2.5 border border-white/5">
            <div className="flex items-center gap-1 text-zinc-400 mb-1">
              <Settings2 className="w-3.5 h-3.5 text-[#D91E2A]" />
              <span>Gearbox</span>
            </div>
            <p className="font-semibold text-white truncate" title={car.transmission}>
              {car.transmission.split(' ')[0]}
            </p>
          </div>

          <div className="bg-white/[0.03] rounded-lg p-2.5 border border-white/5">
            <div className="flex items-center gap-1 text-zinc-400 mb-1">
              <Gauge className="w-3.5 h-3.5 text-[#D91E2A]" />
              <span>Efficiency</span>
            </div>
            <p className="font-semibold text-white truncate" title={car.mileage}>
              {car.mileage}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link
            to={`/car/${car.id}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#09090B] hover:bg-zinc-200 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onBookTestDrive(car)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            Test Drive
          </button>
        </div>
      </div>
    </article>
  );
}
