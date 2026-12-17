import { Award, ShieldCheck, Star, Users } from 'lucide-react';

const TEAM = [
  {
    name: 'Vikram Malhotra',
    role: 'Managing Director & Chief Curator',
    exp: '18 Years in Luxury Automotive Retail',
    quote: 'Every car on our floor is selected as if it were entering a private collection.',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Head of Electric Mobility & Bespoke Finance',
    exp: '12 Years in EV Architecture & Private Banking',
    quote: 'Transitioning to electric performance should feel effortless from charger to circuit.',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Master Diagnostics & Certification Lead',
    exp: '15 Years Certified European Powertrain Engineer',
    quote: 'Our 210-point inspection leaves zero room for compromise.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Siddharth Oberoi',
    vehicle: 'Mercedes-AMG GT 63 S',
    text: 'APEX Motors delivered my AMG GT in an enclosed carrier straight to Pune within 48 hours of paperwork. Their transparency and finance turnaround outmatched every dealership I have dealt with.',
  },
  {
    name: 'Dr. Kavita Nair',
    vehicle: 'Audi RS e-tron GT',
    text: 'From range simulations to getting a 22kW home wallbox installed before delivery day, Ananya and the EV team made my transition to electric seamless.',
  },
  {
    name: 'Kabir & Rhea Sethi',
    vehicle: 'BMW 530i Certified Pre-Owned',
    text: 'Buying pre-owned felt identical to buying brand-new. We received complete paint-depth reports, full BMW service records, and a 2-year warranty.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 bg-[#09090B] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
              About APEX Motors
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Fourteen Years of Automotive Precision & Trust
            </h1>
            <p className="text-zinc-400 leading-relaxed">
              Founded in 2012 at Worli Sea Face, Mumbai, APEX MOTORS was built to replace
              transactional car buying with an international gallery experience. From German
              track-bred coupes to India’s smartest electric SUVs, we unite nine iconic brands under
              one obsidian roof.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {[
                { val: '14+', label: 'Years Legacy' },
                { val: '12,400+', label: 'Cars Delivered' },
                { val: '99.4%', label: 'Client Satisfaction' },
                { val: '9', label: 'Flagship Brands' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-[#121216] border border-white/10 text-center"
                >
                  <p className="font-mono-tech text-2xl font-bold text-[#D91E2A]">{stat.val}</p>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/images/bmw-m4.jpg"
                alt="APEX Motors Showroom Gallery"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-bold text-white">Worli Flagship Pavilion</p>
                  <p className="text-xs text-zinc-300">28,000 sq. ft. Climate-Controlled Gallery</p>
                </div>
                <Award className="w-8 h-8 text-[#D91E2A]" />
              </div>
            </div>
          </div>
        </section>

        {/* Sales & Engineering Team */}
        <section>
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
              Leadership & Specialists
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Meet Our Showroom Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="p-7 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#D91E2A]/60 transition-all space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D91E2A]/15 border border-[#D91E2A]/40 flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#D91E2A]" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#D91E2A] uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">{member.exp}</p>
                </div>
                <p className="text-sm text-zinc-300 italic leading-relaxed">“{member.quote}”</p>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Testimonials */}
        <section className="bg-[#050507] border border-white/10 rounded-3xl p-8 sm:p-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
                Verified Owners
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white mt-2">
                Client Testimonials
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-[#D91E2A]" />
              4.9 / 5 Verified Delivery Score
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl bg-[#121216] border border-white/10 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex text-[#D91E2A] gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">“{item.text}”</p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="font-display font-bold text-white text-sm">{item.name}</p>
                  <p className="text-xs text-[#D91E2A] mt-0.5">{item.vehicle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
