"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-slate-200/50 py-2" 
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
              <span className="text-white font-bold text-lg leading-none">A</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">
                accredian
              </span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: "Programs", href: "#features" },
            { label: "How It Works", href: "#how-it-works" },
            { label: "Testimonials", href: "#testimonials" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#1A73E8] rounded-lg hover:bg-blue-50 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm font-medium text-slate-600 hover:text-[#1A73E8] transition-colors">
            Log In
          </button>
          <Button variant="primary" className="shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow">
            Refer & Earn
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-slate-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-xl p-4 flex flex-col gap-2 animate-slide-up">
          {[
            { label: "Programs", href: "#features" },
            { label: "How It Works", href: "#how-it-works" },
            { label: "Testimonials", href: "#testimonials" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-base font-medium text-slate-700 p-3 hover:bg-blue-50 hover:text-[#1A73E8] rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 mt-3 pt-4 border-t border-slate-100">
            <button className="w-full py-3 text-center font-medium text-slate-700 hover:text-[#1A73E8] transition-colors">
              Log In
            </button>
            <Button variant="primary" className="w-full">Refer & Earn</Button>
          </div>
        </div>
      )}
    </header>
  );
}
