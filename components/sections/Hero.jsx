"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award } from "lucide-react";

export default function Hero({ onOpenConsultation }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Subtle Grid Lines Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5A059]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 text-center z-10 flex flex-col items-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[#C5A059] text-xs uppercase tracking-widest mb-8 shadow-sm"
        >
          <Award className="w-4 h-4" />
          <span>Tier 1 Corporate Law Firm</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-950 max-w-5xl leading-[1.1]"
        >
          Uncompromising Legal Counsel for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#99732b] via-[#C5A059] to-[#99732b]">Complex Corporate Landscapes</span>.
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl font-light leading-relaxed"
        >
          Delivering strategic advocacy, rigorous compliance protection, and decisive solutions for multinational enterprises and high-growth innovators.
        </motion.p>

        {/* Dual CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <a
            href="#practice-areas"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs uppercase tracking-widest font-medium text-white bg-[#0F172A] rounded hover:bg-[#C5A059] transition-all shadow-md group"
          >
            Explore Practice Areas
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-widest font-medium text-slate-800 bg-white border border-slate-300 rounded hover:border-[#C5A059] hover:text-[#C5A059] transition-all shadow-sm"
          >
            Book a Consultation
          </button>
        </motion.div>

        {/* Floating Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 border-t border-slate-200 w-full max-w-4xl"
        >
          <div className="flex items-center justify-center gap-3 text-left">
            <ShieldCheck className="w-8 h-8 text-[#C5A059] shrink-0" />
            <div>
              <p className="font-serif text-slate-950 font-bold text-lg">$1.2B+</p>
              <p className="text-xs text-slate-500">Transactions Secured</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 text-left">
            <Award className="w-8 h-8 text-[#C5A059] shrink-0" />
            <div>
              <p className="font-serif text-slate-950 font-bold text-lg">25+ Years</p>
              <p className="text-xs text-slate-500">Combined Experience</p>
            </div>
          </div>
          <div className="col-span-2 md:col-span-1 flex items-center justify-center gap-3 text-left">
            <ShieldCheck className="w-8 h-8 text-[#C5A059] shrink-0" />
            <div>
              <p className="font-serif text-slate-950 font-bold text-lg">98% Success</p>
              <p className="text-xs text-slate-500">Litigation Record</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}