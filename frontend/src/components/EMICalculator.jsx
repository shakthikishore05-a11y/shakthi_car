import { useState, useEffect } from 'react';
import { Calculator, IndianRupee } from 'lucide-react';
import { formatCurrencyINR } from '../services/api';

function computeEmi({ carPrice, downPayment, interestRate, tenureMonths }) {
  const principal = Math.max(0, Number(carPrice) - Number(downPayment));
  const monthlyRate = Number(interestRate) / 12 / 100;
  const n = Math.max(1, Number(tenureMonths));

  if (principal === 0) {
    return { emi: 0, principal: 0, totalInterest: 0, totalPayable: 0 };
  }

  if (monthlyRate === 0) {
    const emi = principal / n;
    return { emi, principal, totalInterest: 0, totalPayable: principal };
  }

  const factor = Math.pow(1 + monthlyRate, n);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayable = emi * n;
  const totalInterest = totalPayable - principal;

  return {
    emi: Math.round(emi),
    principal: Math.round(principal),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
  };
}

export default function EMICalculator({ initialPrice = 5000000 }) {
  const [carPrice, setCarPrice] = useState(initialPrice);
  const [downPayment, setDownPayment] = useState(Math.round(initialPrice * 0.2));
  const [interestRate, setInterestRate] = useState(8.75);
  const [tenureMonths, setTenureMonths] = useState(60);
  const [result, setResult] = useState(() =>
    computeEmi({
      carPrice: initialPrice,
      downPayment: Math.round(initialPrice * 0.2),
      interestRate: 8.75,
      tenureMonths: 60,
    })
  );

  useEffect(() => {
    setCarPrice(initialPrice);
    const defaultDp = Math.round(initialPrice * 0.2);
    setDownPayment(defaultDp);
    setResult(
      computeEmi({
        carPrice: initialPrice,
        downPayment: defaultDp,
        interestRate,
        tenureMonths,
      })
    );
  }, [initialPrice]);

  const handleCalculate = (e) => {
    if (e) e.preventDefault();
    setResult(computeEmi({ carPrice, downPayment, interestRate, tenureMonths }));
  };

  const principalPct =
    result.totalPayable > 0 ? Math.round((result.principal / result.totalPayable) * 100) : 100;

  return (
    <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D91E2A]/15 border border-[#D91E2A]/40 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-[#D91E2A]" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-white">Luxury Finance & EMI Calculator</h3>
            <p className="text-xs text-zinc-400">Tailored financing estimates with instant breakdown</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleCalculate} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Car Price */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label className="text-zinc-300 font-medium">Vehicle Price (INR)</label>
              <span className="font-mono-tech text-white font-semibold">
                {formatCurrencyINR(carPrice)}
              </span>
            </div>
            <input
              type="number"
              min="500000"
              max="100000000"
              step="50000"
              value={carPrice}
              onChange={(e) => setCarPrice(Number(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-white font-mono-tech text-sm focus:outline-none focus:border-[#D91E2A]"
            />
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label className="text-zinc-300 font-medium">Down Payment</label>
              <span className="font-mono-tech text-white font-semibold">
                {formatCurrencyINR(downPayment)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={Math.max(100000, Math.round(carPrice * 0.85))}
              step="50000"
              value={Math.min(downPayment, Math.round(carPrice * 0.85))}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full apex-range"
            />
            <div className="flex justify-between text-[11px] text-zinc-500 mt-1">
              <span>₹0</span>
              <span>Max 85% ({formatCurrencyINR(Math.round(carPrice * 0.85))})</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label className="text-zinc-300 font-medium">Interest Rate (% p.a.)</label>
              <span className="font-mono-tech text-white font-semibold">{interestRate}%</span>
            </div>
            <input
              type="range"
              min="6"
              max="16"
              step="0.25"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full apex-range"
            />
          </div>

          {/* Loan Duration */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label className="text-zinc-300 font-medium">Loan Duration</label>
              <span className="font-mono-tech text-white font-semibold">
                {tenureMonths} Months ({(tenureMonths / 12).toFixed(1)} Years)
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 mb-2">
              {[12, 24, 36, 48, 60, 72, 84].slice(0, 5).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTenureMonths(m)}
                  className={`py-2 rounded-lg text-xs font-mono-tech font-semibold border transition-colors cursor-pointer ${
                    tenureMonths === m
                      ? 'bg-[#D91E2A] border-[#D91E2A] text-white'
                      : 'bg-[#09090B] border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {m / 12}Y
                </button>
              ))}
            </div>
            <input
              type="range"
              min="12"
              max="84"
              step="6"
              value={tenureMonths}
              onChange={(e) => setTenureMonths(Number(e.target.value))}
              className="w-full apex-range"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.18em] transition-all shadow-lg shadow-[#D91E2A]/25 cursor-pointer"
          >
            Calculate EMI
          </button>
        </div>

        {/* Result Summary */}
        <div className="lg:col-span-5 bg-[#09090B] border border-white/10 rounded-2xl p-6 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 block">
              Estimated Monthly EMI
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <IndianRupee className="w-6 h-6 text-[#D91E2A]" />
              <span className="font-mono-tech text-3xl sm:text-4xl font-bold text-white">
                {formatCurrencyINR(result.emi).replace('₹', '')}
              </span>
              <span className="text-xs text-zinc-400">/ month</span>
            </div>
          </div>

          {/* Ratio Bar */}
          <div>
            <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden flex">
              <div
                className="bg-white h-full transition-all duration-300"
                style={{ width: `${principalPct}%` }}
              />
              <div
                className="bg-[#D91E2A] h-full transition-all duration-300"
                style={{ width: `${100 - principalPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-zinc-400 mt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white" /> Principal ({principalPct}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D91E2A]" /> Interest ({100 - principalPct}%)
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-400">Loan Principal</span>
              <span className="font-mono-tech text-white">{formatCurrencyINR(result.principal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Total Interest Payable</span>
              <span className="font-mono-tech text-[#D91E2A]">
                {formatCurrencyINR(result.totalInterest)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-white/10 font-semibold">
              <span className="text-white">Total Amount Payable</span>
              <span className="font-mono-tech text-white">{formatCurrencyINR(result.totalPayable)}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
