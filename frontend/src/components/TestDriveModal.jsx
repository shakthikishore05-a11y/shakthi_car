import { X } from 'lucide-react';
import TestDriveForm from './TestDriveForm';

export default function TestDriveModal({ isOpen, onClose, selectedCar }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="test-drive-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#121216] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-[#D91E2A] text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 pr-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D91E2A]">
            VIP Concierge Experience
          </span>
          <h2 id="test-drive-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            Book Your Private Test Drive
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Experience precision engineering on curated routes with our product specialists.
          </p>
        </div>

        <TestDriveForm selectedCar={selectedCar} />
      </div>
    </div>
  );
}
