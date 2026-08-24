"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutFirm() {
  const highlights = [
    "Decades of combined courtroom and transactional mastery",
    "Tailored counsel aligned with executive business strategies",
    "Uncompromising confidentiality and ethical dedication",
  ];

  return (
    <section id="about" className="py-28 bg-white relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Narrative */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
            Institutional Legacy
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-950 mt-3 leading-tight">
            Strategic Precision Meets Unyielding Advocacy
          </h2>
          <p className="text-slate-600 mt-6 font-light leading-relaxed">
            Founded on the principle that modern enterprises require agile, high-stakes counsel, Apex Legal Counsel has grown into a premier tier-1 firm. We bridge the gap between rigorous regulatory compliance and aggressive business growth.
          </p>
          
          <ul className="mt-8 space-y-4">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-slate-700 text-sm">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column: Statistics Cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-6"
        >
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-xl shadow-sm flex flex-col justify-center">
            <p className="font-serif text-4xl lg:text-5xl font-bold text-[#C5A059]">$1.2B+</p>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-2">Transactions Handled</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-xl shadow-sm flex flex-col justify-center">
            <p className="font-serif text-4xl lg:text-5xl font-bold text-slate-950">98%</p>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-2">Success Rate</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-xl shadow-sm flex flex-col justify-center">
            <p className="font-serif text-4xl lg:text-5xl font-bold text-slate-950">500+</p>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-2">Corporate Clients</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-xl shadow-sm flex flex-col justify-center">
            <p className="font-serif text-4xl lg:text-5xl font-bold text-[#C5A059]">25+</p>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-2">Industry Awards</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}