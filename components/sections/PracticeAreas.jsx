"use client";

import { motion } from "framer-motion";
import { Building2, Scale, Cpu, ShieldAlert, Users, ArrowUpRight } from "lucide-react";

const practices = [
  {
    icon: Building2,
    title: "Corporate & M&A",
    description: "Guiding complex domestic and cross-border mergers, acquisitions, joint ventures, and corporate restructurings.",
  },
  {
    icon: Scale,
    title: "Litigation & Dispute Resolution",
    description: "Aggressive courtroom advocacy and strategic arbitration for high-stakes commercial disputes.",
  },
  {
    icon: Cpu,
    title: "Intellectual Property",
    description: "Comprehensive portfolio management, patent strategy, trademark protection, and trade secret defense.",
  },
  {
    icon: ShieldAlert,
    title: "Regulatory Compliance",
    description: "Navigating shifting legal frameworks, anti-corruption standards, and institutional audits with precision.",
  },
  {
    icon: Users,
    title: "Employment & Labor Law",
    description: "Structuring executive contracts, compliance policies, dispute mitigation, and labor relations.",
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-28 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
              Our Expertise
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-950 mt-3">
              Core Practice Areas
            </h2>
          </div>
          <p className="text-slate-600 max-w-md mt-4 md:mt-0 font-light text-sm md:text-base">
            Providing tailored legal frameworks engineered to protect assets, manage exposure, and fuel commercial momentum.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white border border-slate-200 hover:border-[#C5A059]/60 p-8 rounded-xl transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-lg bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#C5A059] transition-colors" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-950 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center text-xs uppercase tracking-wider text-[#C5A059] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More &rarr;
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}