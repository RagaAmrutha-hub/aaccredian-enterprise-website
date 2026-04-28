import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose Your Program",
    description: "Explore our wide range of management and technology programs tailored to your career goals.",
    icon: "🎯",
  },
  {
    number: "02",
    title: "Apply & Enroll",
    description: "Submit your application online. Our admission counselors will guide you through the seamless enrollment process.",
    icon: "📝",
  },
  {
    number: "03",
    title: "Learn & Upskill",
    description: "Attend live classes, complete hands-on projects, and get mentored by industry experts.",
    icon: "📚",
  },
  {
    number: "04",
    title: "Accelerate Career",
    description: "Leverage our placement assistance to land your dream job and accelerate your career growth.",
    icon: "🚀",
  },
];

export default function HowItWorks() {
  return (
    <SectionWrapper background="slate" id="how-it-works">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Text & Steps */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#1A73E8]"></span>
            <span className="text-sm font-medium text-blue-700">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Your Journey to <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">Success</span>
          </h2>
          <p className="text-lg text-slate-600 mb-10">
            A simple, structured path to upgrading your skills and advancing your professional journey.
          </p>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="group flex gap-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    {step.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-[#1A73E8] mb-1">{step.number}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#1A73E8] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl -rotate-3 transform origin-bottom-right"></div>
          <div className="relative bg-white rounded-3xl p-8 lg:p-10 border border-slate-100 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Program <span className="text-[#1A73E8]">Highlights</span>
            </h3>
            <ul className="space-y-4">
              {[
                "6-12 Months Duration",
                "Weekend Live Sessions",
                "1-on-1 Mentorship",
                "Real-world Case Studies",
                "Alumni Network Access"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-500 group-hover:scale-110 transition-all duration-300">
                    <CheckCircle2 className="w-5 h-5 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  10K+
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">Successful Alumni</div>
                  <div className="text-sm text-slate-600">Working at top companies worldwide</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
