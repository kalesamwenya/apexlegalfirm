"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ConsultationModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "Corporate & M&A",
    summary: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({ name: "", email: "", phone: "", practiceArea: "Corporate & M&A", summary: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-8 overflow-hidden text-slate-900"
        >
          {/* Close Button */}
          <button
            onClick={resetAndClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-700"
          >
            <X className="w-6 h-6" />
          </button>

          {!submitted ? (
            <div>
              <div className="flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-widest font-semibold mb-2">
                <ShieldCheck className="w-4 h-4" />
                Confidential Consultation
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-950">
                Schedule a Consultation
              </h3>
              <p className="text-slate-500 text-sm mt-1 mb-6 font-light">
                Provide your case details below. Our intake team will review and contact you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1 font-medium">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-[#C5A059]"
                    placeholder="Johnathan Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1 font-medium">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-[#C5A059]"
                      placeholder="j.doe@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1 font-medium">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-[#C5A059]"
                      placeholder="+1 (555) 019-2834"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1 font-medium">Practice Area</label>
                  <select
                    value={formData.practiceArea}
                    onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-[#C5A059]"
                  >
                    <option>Corporate & M&A</option>
                    <option>Litigation & Dispute Resolution</option>
                    <option>Intellectual Property</option>
                    <option>Regulatory Compliance</option>
                    <option>Employment & Labor Law</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1 font-medium">Case Summary</label>
                  <textarea
                    rows="3"
                    required
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-[#C5A059]"
                    placeholder="Briefly describe your legal inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 py-3.5 text-xs uppercase tracking-widest font-medium text-white bg-slate-900 rounded hover:bg-[#C5A059] transition-all shadow-md disabled:opacity-50"
                >
                  {loading ? "Transmitting..." : "Submit Confidential Inquiry"}
                </button>
              </form>
            </div>
          ) : (
            <div className="py-12 text-center">
              <div className="w-16 h-16 bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-full flex items-center justify-center mx-auto text-[#C5A059] mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-950">Inquiry Received</h3>
              <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto font-light">
                Thank you. Your confidential submission has been routed to our senior intake partners. We will reach out shortly.
              </p>
              <button
                onClick={resetAndClose}
                className="mt-8 px-6 py-2.5 text-xs uppercase tracking-widest text-white bg-slate-900 rounded font-medium hover:bg-[#C5A059]"
              >
                Close Window
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}