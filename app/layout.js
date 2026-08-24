import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Apex Legal Counsel | Corporate Law & Litigation",
  description: "Uncompromising Legal Counsel for Complex Corporate Landscapes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} light`}>
      <body className="bg-white text-slate-900 antialiased selection:bg-[#C5A059] selection:text-white">
        {children}
      </body>
    </html>
  );
}