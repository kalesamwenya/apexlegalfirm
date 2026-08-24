import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#070c1f] border-t border-slate-800 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059]">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-serif text-lg tracking-wider font-bold text-white">
              APEX <span className="text-[#C5A059]">LEGAL</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            Uncompromising Legal Counsel for Complex Corporate Landscapes worldwide.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif text-white font-medium text-sm mb-4">Practice Areas</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="#practice-areas" className="hover:text-[#C5A059]">Corporate & M&A</Link></li>
            <li><Link href="#practice-areas" className="hover:text-[#C5A059]">Litigation</Link></li>
            <li><Link href="#practice-areas" className="hover:text-[#C5A059]">Intellectual Property</Link></li>
            <li><Link href="#practice-areas" className="hover:text-[#C5A059]">Regulatory Compliance</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white font-medium text-sm mb-4">Firm Leadership</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="#attorneys" className="hover:text-[#C5A059]">Partners & Counsel</Link></li>
            <li><Link href="#about" className="hover:text-[#C5A059]">Our Philosophy</Link></li>
            <li><Link href="#insights" className="hover:text-[#C5A059]">Legal Insights</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white font-medium text-sm mb-4">Global Offices</h4>
          <p className="text-xs leading-relaxed text-slate-400">
            <strong>New York:</strong> 500 Park Avenue, 24th Floor<br />
            <strong>London:</strong> 1 Canada Square, Canary Wharf<br />
            <strong>Singapore:</strong> Marina Bay Financial Centre
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
        <p>&copy; {new Date().getFullYear()} Apex Legal Counsel. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
      </div>
    </footer>
  );
}