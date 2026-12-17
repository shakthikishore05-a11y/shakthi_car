import { Car, CreditCard, Shield, Sparkles, Wrench, Zap } from 'lucide-react';
import EMICalculator from '../components/EMICalculator';

const SERVICES = [
  {
    icon: CreditCard,
    title: 'Priority Luxury Financing',
    desc: 'Tailored balloon-payment, corporate lease, and zero-down structures approved in under 45 minutes with partner private banks.',
  },
  {
    icon: Shield,
    title: '210-Point Certified Trade-In',
    desc: 'Instant scientific valuation for your current vehicle with seamless exchange equity applied directly toward your next car.',
  },
  {
    icon: Sparkles,
    title: 'PPF & Ceramic Studio Lab',
    desc: 'Self-healing 10-mil XPEL paint protection film, 9H graphene ceramic coating, and hydrophobic glass armor.',
  },
  {
    icon: Zap,
    title: 'EV Home Charger Installation',
    desc: 'End-to-end site electrical audit and 7.4kW / 22kW AC wallbox commissioning before your electric car arrives.',
  },
  {
    icon: Wrench,
    title: 'Master Technician Care',
    desc: 'Factory-grade diagnostic bays, annual maintenance packages, and enclosed flatbed pickup & drop service.',
  },
  {
    icon: Car,
    title: 'Doorstep VIP Test Drives',
    desc: 'Have any flagship sedan, performance coupe, or electric SUV delivered to your home or office for a private drive.',
  },
];

export default function ServicesPage({ onOpenTestDrive }) {
  return (
    <div className="pt-28 pb-24 bg-[#09090B] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
              Ownership Privileges
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
              Concierge & After-Sales Excellence
            </h1>
            <p className="text-zinc-400 mt-3 max-w-2xl text-sm sm:text-base">
              Our commitment extends far beyond delivery day with bespoke financing, studio
              detailing, EV infrastructure, and master service support.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTestDrive(null)}
            className="px-6 py-3.5 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors self-start md:self-auto cursor-pointer"
          >
            Schedule VIP Visit
          </button>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className="p-7 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#D91E2A]/60 transition-all space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D91E2A]/15 border border-[#D91E2A]/40 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#D91E2A]" />
                </div>
                <h2 className="font-display text-xl font-bold text-white">{srv.title}</h2>
                <p className="text-sm text-zinc-400 leading-relaxed">{srv.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Finance EMI Section */}
        <EMICalculator initialPrice={6595000} />
      </div>
    </div>
  );
}
