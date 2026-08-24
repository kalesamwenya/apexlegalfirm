"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const attorneys = [
  {
    name: "Victoria Sterling",
    role: "Managing Partner & Corporate Chair",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    specialty: "Mergers & Acquisitions",
  },
  {
    name: "Jonathan Vance",
    role: "Senior Partner, Litigation",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    specialty: "Commercial Litigation",
  },
  {
    name: "Elena Rostova",
    role: "Partner, Intellectual Property",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    specialty: "IP & Tech Patents",
  },
];

export default function Attorneys({ onOpenConsultation }) {
  return (
    <section id="attorneys" className="py-28 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
            Leadership
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-950 mt-3">
            Our Distinguished Partners
          </h2>
          <p className="text-slate-600 mt-4 text-sm md:text-base font-light">
            Decades of specialized industry experience guiding Fortune 500 companies and visionary startups.
          </p>
        </div>

        {/* Attorneys Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {attorneys.map((attorney, idx) => (
            <motion.div
              key={attorney.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={attorney.image}
                  alt={attorney.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent opacity-80" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#C5A059] text-[10px] uppercase tracking-widest px-3 py-1 rounded border border-[#C5A059]/30 font-semibold">
                  {attorney.specialty}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-slate-950">
                  {attorney.name}
                </h3>
                <p className="text-slate-500 text-xs mt-1 font-light">
                  {attorney.role}
                </p>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={onOpenConsultation}
                    className="text-xs uppercase tracking-widest text-[#C5A059] hover:underline font-semibold"
                  >
                    Request Consultation
                  </button>
                  <div className="flex gap-2">
                    <span className="p-2 rounded bg-slate-50 border border-slate-200 text-slate-600 hover:text-[#C5A059] transition-colors cursor-pointer">
                      <Mail className="w-4 h-4" />
                    </span>
                    <span className="p-2 rounded bg-slate-50 border border-slate-200 text-slate-600 hover:text-[#C5A059] transition-colors cursor-pointer">
                      <Phone className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}