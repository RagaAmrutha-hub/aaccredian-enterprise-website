"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { LeadCaptureForm } from "@/components/form/LeadCaptureForm";
import { Users, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: <Users className="w-5 h-5" />, value: "50K+", label: "Students" },
  { icon: <Award className="w-5 h-5" />, value: "200+", label: "Hiring Partners" },
  { icon: <TrendingUp className="w-5 h-5" />, value: "3x", label: "Avg Salary Hike" },
];

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        {/* Animated Background Elements */}
        <div className="absolute top-20 right-0 translate-x-1/4 w-[700px] h-[700px] bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-10 left-0 -translate-x-1/3 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/8 to-pink-500/8 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(26,115,232,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,115,232,0.03)_1px,transparent_1px)] bg-[size:40px_40px] -z-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Text & CTA */}
            <div className="flex flex-col gap-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 w-fit mx-auto lg:mx-0">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-sm font-medium text-blue-700">#1 Platform for Career Growth</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                Unlock Your <span className="bg-gradient-to-r from-[#1A73E8] via-[#7C3AED] to-[#1A73E8] bg-clip-text text-transparent animate-gradient">Next-Gen</span> Expertise
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Join the world's most comprehensive management programs designed for professionals ready to scale their careers.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mt-2">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-shadow">
                  Explore Programs
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto border-2 hover:bg-blue-50 transition-colors"
                  onClick={() => setIsModalOpen(true)}
                >
                  Talk to an Advisor
                </Button>
              </div>

              {/* Stats Row */}
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 md:gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-[#1A73E8]">
                      {stat.icon}
                    </div>
                    <div className="text-left">
                      <div className="text-lg font-bold text-slate-900">{stat.value}</div>
                      <div className="text-xs text-slate-500">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="mt-6 flex items-center justify-center lg:justify-start gap-6 text-sm font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  Industry Endorsed
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  Expert Faculty
                </div>
              </div>
            </div>

            {/* Right Column: Visual / Mockup */}
          <div className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-2xl bg-white border border-slate-100 hidden md:block group">
            <Image
              src="/hero.png"
              alt="Professionals collaborating"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Floating Elements */}
            <div className="absolute -left-8 top-1/3 p-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/50 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">Job Guaranteed</div>
                  <div className="text-xs text-slate-500">For top performers</div>
                </div>
              </div>
            </div>

            {/* Second Floating Element */}
            <div className="absolute -right-6 bottom-1/3 p-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/50 animate-float-delayed">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-[#1A73E8] flex items-center justify-center text-white font-bold text-lg">
                  🎓
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">100% Placement</div>
                  <div className="text-xs text-slate-500">Support</div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Talk to an Advisor"
      >
        <LeadCaptureForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
}
