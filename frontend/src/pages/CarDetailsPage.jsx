import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Cpu,
  Fuel,
  Gauge,
  MessageCircle,
  Palette,
  Settings2,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import EMICalculator from '../components/EMICalculator';
import EnquiryForm from '../components/EnquiryForm';
import { carService, formatCurrencyINR, resolveImageUrl } from '../services/api';

export default function CarDetailsPage({ onOpenTestDrive }) {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    carService
      .getById(id)
      .then((res) => {
        setCar(res.car);
        setActiveImage(res.car.image_url);
        setError('');
      })
      .catch(() => setError('Vehicle details could not be loaded.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="h-[480px] rounded-3xl bg-[#121216] border border-white/10 animate-pulse" />
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 text-center min-h-screen">
        <h1 className="font-display text-3xl font-bold text-white">Vehicle Not Found</h1>
        <p className="text-zinc-400 mt-2">{error}</p>
        <Link
          to="/cars/all"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D91E2A] text-white text-xs font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Showroom
        </Link>
      </div>
    );
  }

  const gallery = Array.isArray(car.gallery) && car.gallery.length > 0 ? car.gallery : [car.image_url];
  const whatsappText = encodeURIComponent(
    `Hello APEX MOTORS, I am interested in the ${car.year} ${car.brand} ${car.model} (${formatCurrencyINR(
      car.price
    )}). Please share availability and financing options.`
  );

  const specs = [
    { icon: Cpu, label: 'Engine / Powertrain', value: car.engine },
    { icon: Zap, label: 'Peak Output', value: car.horsepower },
    { icon: Gauge, label: '0 – 100 km/h', value: car.acceleration },
    { icon: Gauge, label: 'Top Speed', value: car.top_speed },
    { icon: Settings2, label: 'Transmission', value: car.transmission },
    { icon: Fuel, label: 'Fuel & Efficiency', value: `${car.fuel_type} • ${car.mileage}` },
    { icon: Users, label: 'Seating Capacity', value: `${car.seating_capacity} Seats` },
    { icon: Palette, label: 'Exterior Finish', value: car.color },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#09090B] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to={`/cars/${car.category}`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#D91E2A]" />
            Back to {car.category} cars
          </Link>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 font-mono-tech text-xs text-zinc-300">
            SKU #{String(car.id).padStart(4, '0')}
          </span>
        </div>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Large Image & Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#121216] border border-white/10 shadow-2xl">
              <img
                src={resolveImageUrl(activeImage || car.image_url)}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#D91E2A] text-white text-[11px] font-bold uppercase tracking-[0.14em]">
                  {car.category}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-white/15 text-white font-mono-tech text-xs">
                  {car.year}
                </span>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === img
                        ? 'border-[#D91E2A] scale-[0.98]'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={resolveImageUrl(img)}
                      alt={`${car.model} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Summary & Actions */}
          <div className="lg:col-span-5 bg-[#121216] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
                {car.brand}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                {car.model}
              </h1>
              <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{car.description}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#09090B] border border-white/10">
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 block">
                Ex-Showroom Price
              </span>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-mono-tech text-3xl sm:text-4xl font-bold text-white">
                  {formatCurrencyINR(car.price)}
                </span>
                <span className="text-xs text-emerald-400 font-semibold">{car.stock_status}</span>
              </div>
              <p className="text-xs text-zinc-500 mt-2">
                Includes APEX Certified 210-point inspection & priority registration assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onOpenTestDrive(car)}
                className="inline-flex items-center justify-center gap-2 py-4 px-5 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.16em] transition-all shadow-lg shadow-[#D91E2A]/25 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Book Test Drive
              </button>
              <a
                href={`https://wa.me/919820077880?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 py-4 px-5 rounded-xl bg-white text-[#09090B] hover:bg-zinc-200 text-xs font-bold uppercase tracking-[0.16em] transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                WhatsApp Specialist
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-400 pt-2 border-t border-white/10">
              <ShieldCheck className="w-5 h-5 text-[#D91E2A] shrink-0" />
              <span>Comprehensive warranty & nationwide enclosed delivery available.</span>
            </div>
          </div>
        </div>

        {/* Complete Specifications & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#121216] border border-white/10 rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-white mb-6">
              Engine & Technical Specifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="p-4 rounded-2xl bg-[#09090B] border border-white/10 flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#D91E2A]/15 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#D91E2A]" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
                        {spec.label}
                      </span>
                      <span className="text-sm font-semibold text-white mt-0.5 block">
                        {spec.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#121216] border border-white/10 rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-white mb-6">
              Key Luxury & Tech Features
            </h2>
            <ul className="space-y-3">
              {(car.features || []).map((feat) => (
                <li
                  key={feat}
                  className="p-3.5 rounded-xl bg-[#09090B] border border-white/10 flex items-center gap-3 text-sm text-zinc-200"
                >
                  <span className="w-6 h-6 rounded-full bg-[#D91E2A]/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#D91E2A]" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive EMI Calculator */}
        <EMICalculator initialPrice={car.price} />

        {/* Direct Enquiry Form */}
        <div className="bg-[#121216] border border-white/10 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
              Direct Concierge
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Enquire About {car.brand} {car.model}
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Request an on-road price breakdown for your city, corporate lease quote, or trade-in
              valuation for your current vehicle.
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#09090B] border border-white/10 rounded-2xl p-6">
            <EnquiryForm car={car} />
          </div>
        </div>
      </div>
    </div>
  );
}
