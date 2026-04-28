import React from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, X, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#1A73E8]/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#7C3AED]/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
                <span className="text-white font-bold text-xl leading-none">A</span>
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">
                  accredian
                </span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering professionals worldwide with next-generation management and technology education. Accelerate your career today.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <span className="text-sm font-bold">Fb</span>, label: "Facebook" },
                { icon: <X className="w-4 h-4" />, label: "X (Twitter)" },
                { icon: <span className="text-sm font-bold">in</span>, label: "LinkedIn" },
                { icon: <span className="text-sm font-bold">IG</span>, label: "Instagram" },
              ].map((social, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center hover:bg-[#1A73E8] hover:text-white transition-all duration-300 group-hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Programs</h4>
            <ul className="space-y-3">
              {[
                "Product Management",
                "Data Science",
                "Business Analytics",
                "Digital Marketing",
                "Leadership & Strategy"
              ].map((item, i) => (
                <li key={i}>
                  <Link href="#" className="text-slate-400 hover:text-[#1A73E8] hover:translate-x-1 inline-flex items-center gap-2 transition-all duration-200">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                "About Us",
                "Careers",
                "Contact",
                "Blog",
                "Press"
              ].map((item, i) => (
                <li key={i}>
                  <Link href="#" className="text-slate-400 hover:text-[#1A73E8] hover:translate-x-1 inline-flex items-center gap-2 transition-all duration-200">
                    <ArrowRight className="w-3 h-3" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1A73E8]/10 flex items-center justify-center text-[#1A73E8] flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Email</div>
                  <a href="mailto:admissions@accredian.com" className="text-slate-300 hover:text-[#1A73E8] transition-colors">
                    admissions@accredian.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1A73E8]/10 flex items-center justify-center text-[#1A73E8] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Phone</div>
                  <a href="tel:+15551234567" className="text-slate-300 hover:text-[#1A73E8] transition-colors">
                    +1 (555) 123-4567
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1A73E8]/10 flex items-center justify-center text-[#1A73E8] flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Address</div>
                  <div className="text-slate-400">
                    123 Innovation Drive,<br />
                    Tech Park, Suite 400<br />
                    San Francisco, CA 94105
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-8 border-y border-slate-800 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-semibold text-lg mb-1">Subscribe to our newsletter</h4>
              <p className="text-slate-400 text-sm">Get the latest updates on courses and career tips.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 md:w-72 px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#1A73E8] focus:ring-1 focus:ring-[#1A73E8] transition-all"
              />
              <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Accredian. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
