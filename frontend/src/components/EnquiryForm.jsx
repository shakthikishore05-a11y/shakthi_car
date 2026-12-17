import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { enquiryService } from '../services/api';

export default function EnquiryForm({ car = null, defaultSubject = 'Showroom Enquiry' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: car ? `Enquiry: ${car.brand} ${car.model}` : defaultSubject,
    message: '',
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (form.name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return setError('Please enter a valid email.');
    if (form.phone.trim().length < 8) return setError('Please enter a valid phone number.');
    if (form.message.trim().length < 10)
      return setError('Please include a brief message (at least 10 characters).');

    setSubmitting(true);
    try {
      const res = await enquiryService.create({
        ...form,
        car_id: car?.id || null,
        car_model: car ? `${car.brand} ${car.model}` : '',
      });
      setSuccessMsg(res.message || 'Enquiry submitted successfully!');
      setForm((prev) => ({ ...prev, name: '', email: '', phone: '', message: '' }));
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send enquiry. Please try again.');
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
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            placeholder="+91 98200 12345"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            placeholder="you@domain.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
            Subject
          </label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
          Your Message *
        </label>
        <textarea
          rows="4"
          required
          placeholder="Tell us about pricing, trade-in evaluation, finance options, or bespoke trim..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A] resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-white text-[#09090B] hover:bg-zinc-200 disabled:opacity-60 text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4 text-[#D91E2A]" />
        {submitting ? 'Sending Enquiry...' : 'Send Showroom Enquiry'}
      </button>
    </form>
  );
}
