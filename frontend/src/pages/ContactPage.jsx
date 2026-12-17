import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import TestDriveForm from '../components/TestDriveForm';

export default function ContactPage() {
  const whatsappUrl =
    'https://wa.me/919820077880?text=' +
    encodeURIComponent(
      'Hello APEX MOTORS Concierge, I would like to enquire about a vehicle / schedule a showroom visit.'
    );

  return (
    <div className="pt-28 pb-24 bg-[#09090B] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D91E2A]">
              Connect With Concierge
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
              Visit Our Flagship Showroom
            </h1>
            <p className="text-zinc-400 mt-3 max-w-2xl text-sm sm:text-base">
              Speak directly with our luxury automotive advisors, book a private viewing, or reach
              us instantly on WhatsApp.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.16em] transition-all shadow-lg shadow-emerald-600/25 self-start md:self-auto"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Enquiry
          </a>
        </div>

        {/* Contact Info + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-[#121216] border border-white/10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D91E2A]/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#D91E2A]" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-white">Showroom Address</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    APEX Pavilion, 420 Worli Sea Face Boulevard, Worli, Mumbai, Maharashtra 400018
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D91E2A]/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#D91E2A]" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-white">Direct Phone Lines</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Showroom Desk: <span className="text-white">+91 22 4900 8800</span>
                    <br />
                    VIP Concierge: <span className="text-white">+91 98200 77880</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D91E2A]/15 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#D91E2A]" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-white">Email Address</h2>
                  <p className="text-sm text-zinc-400 mt-1">concierge@apexmotors.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D91E2A]/15 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#D91E2A]" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-white">Showroom Hours</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Mon – Sat: 09:30 AM – 08:30 PM
                    <br />
                    Sunday: 10:30 AM – 07:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/10 bg-[#121216] min-h-[360px] flex flex-col">
            <iframe
              title="APEX MOTORS Showroom Location Map"
              src="https://www.google.com/maps?q=Worli+Sea+Face+Mumbai&output=embed"
              className="w-full flex-1 min-h-[340px] border-0 grayscale contrast-125 opacity-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-5 py-3 bg-[#121216] border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
              <span>Valet parking & EV fast-charging bays available on-site</span>
              <a
                href="https://maps.google.com/?q=Worli+Sea+Face+Mumbai"
                target="_blank"
                rel="noreferrer"
                className="text-[#D91E2A] font-semibold hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Contact Enquiry & Test Drive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#121216] border border-white/10 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D91E2A]">
                General & Sales Enquiry
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                Send Us a Message
              </h2>
            </div>
            <EnquiryForm />
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#121216] border border-white/10 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D91E2A]">
                Reserve Your Drive
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                Book a Test Drive
              </h2>
            </div>
            <TestDriveForm />
          </div>
        </div>
      </div>
    </div>
  );
}
