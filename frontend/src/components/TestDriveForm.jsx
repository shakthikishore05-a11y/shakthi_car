import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, Phone, User, Car } from 'lucide-react';
import { bookingService, carService } from '../services/api';

const timeSlots = ['10:00 AM', '11:30 AM', '01:30 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

export default function TestDriveForm({ selectedCar = null, onSuccess }) {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    customer_name: '',
    mobile: '',
    email: '',
    car_id: selectedCar?.id || '',
    car_model: selectedCar ? `${selectedCar.brand} ${selectedCar.model}` : '',
    preferred_date: '',
    preferred_time: '11:30 AM',
    notes: '',
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    carService
      .getAll()
      .then((res) => {
        const list = res.cars || [];
        setCars(list);
        if (!selectedCar && list.length > 0 && !form.car_model) {
          setForm((prev) => ({
            ...prev,
            car_id: list[0].id,
            car_model: `${list[0].brand} ${list[0].model}`,
          }));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (selectedCar) {
      setForm((prev) => ({
        ...prev,
        car_id: selectedCar.id,
        car_model: `${selectedCar.brand} ${selectedCar.model}`,
      }));
    }
  }, [selectedCar]);

  const today = new Date().toISOString().split('T')[0];

  const validate = () => {
    if (form.customer_name.trim().length < 2) return 'Please enter your full name.';
    if (!/^[+\d\s-]{8,16}$/.test(form.mobile.trim()))
      return 'Please enter a valid mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return 'Please enter a valid email address.';
    if (!form.car_model.trim()) return 'Please select a vehicle model.';
    if (!form.preferred_date) return 'Please choose a preferred date.';
    return '';
  };

  const handleCarSelect = (e) => {
    const val = e.target.value;
    const match = cars.find((c) => `${c.brand} ${c.model}` === val);
    setForm((prev) => ({
      ...prev,
      car_model: val,
      car_id: match ? match.id : '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    const validationErr = validate();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    try {
      const res = await bookingService.create({
        ...form,
        car_id: form.car_id || null,
      });
      setSuccessMsg(
        res.message || 'Your VIP test drive booking has been confirmed in our showroom database.'
      );
      setForm((prev) => ({
        ...prev,
        customer_name: '',
        mobile: '',
        email: '',
        preferred_date: '',
        notes: '',
      }));
      if (onSuccess) onSuccess(res.booking);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3.5 rounded-xl bg-[#D91E2A]/15 border border-[#D91E2A]/50 text-red-200 text-sm">
          {error}
        </div>
      )}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Customer Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              placeholder="e.g. Rohan Sharma"
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Mobile Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              required
              placeholder="+91 98200 12345"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              placeholder="you@domain.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Selected Car Model *
          </label>
          <div className="relative">
            <Car className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={form.car_model}
              onChange={handleCarSelect}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
            >
              {selectedCar && (
                <option value={`${selectedCar.brand} ${selectedCar.model}`}>
                  {selectedCar.brand} {selectedCar.model}
                </option>
              )}
              {cars
                .filter((c) => !selectedCar || c.id !== selectedCar.id)
                .map((c) => (
                  <option key={c.id} value={`${c.brand} ${c.model}`}>
                    {c.brand} {c.model} ({c.year})
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Preferred Date *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="date"
              required
              min={today}
              value={form.preferred_date}
              onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Preferred Time *
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={form.preferred_time}
              onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
            >
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
          Special Requests (Optional)
        </label>
        <input
          type="text"
          placeholder="Chauffeur pickup, home test drive, or comparison request..."
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 px-6 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.18em] transition-all shadow-lg shadow-[#D91E2A]/25 cursor-pointer"
      >
        {submitting ? 'Scheduling Your Drive...' : 'Submit Booking'}
      </button>
    </form>
  );
}
