"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const articles = [
  {
    title: "Navigating Cross-Border M&A Regulations in 2026",
    category: "Corporate Law",
    date: "August 14, 2026",
    excerpt: "Key compliance considerations for multinational enterprises structuring acquisitions under revised global oversight rules.",
  },
  {
    title: "Protecting Intellectual Property in the Age of AI Automation",
    category: "Intellectual Property",
    date: "July 29, 2026",
    excerpt: "Emerging legal precedents regarding algorithmic creative outputs and software patent eligibility.",
  },
  {
    title: "Mitigating Commercial Litigations Before Courtroom Escalation",
    category: "Dispute Resolution",
    date: "July 12, 2026",
    excerpt: "Proactive arbitration strategies designed to protect balance sheets and secure executive alignment.",
  },
];

export default function Insights() {
  return (
    <section id="insights" className="py-28 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
              Thought Leadership
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-950 mt-3">
              Legal Insights & Updates
            </h2>
          </div>
          <p className="text-slate-600 max-w-md mt-4 md:mt-0 font-light text-sm md:text-base">
            Expert commentaries on emerging regulatory shifts, corporate governance, and complex case studies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 border border-slate-200 p-8 rounded-xl flex flex-col justify-between hover:border-[#C5A059]/40 transition-colors shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="text-[#C5A059] uppercase tracking-widest font-semibold">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-950 mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  {item.excerpt}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs uppercase tracking-wider text-[#C5A059] font-medium cursor-pointer group">
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}