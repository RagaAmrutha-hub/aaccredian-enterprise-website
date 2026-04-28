import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { GraduationCap, Briefcase, TrendingUp, Users, Award, Globe, ArrowRight } from "lucide-react";

const features = [
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Top University Partnerships",
    description: "Learn from the best. Our programs are designed in collaboration with globally recognized universities.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "100% Placement Assistance",
    description: "Dedicated career support, resume building, and guaranteed interview opportunities for top performers.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Industry-Relevant Curriculum",
    description: "Stay ahead of the curve with courses tailored to current market demands and emerging technologies.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Live Interactive Classes",
    description: "Engage with expert faculty and peers in real-time, fostering a collaborative learning environment.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "1-on-1 Mentorship",
    description: "Get personalized guidance from industry leaders to navigate your career path effectively.",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Global Alumni Network",
    description: "Connect with thousands of successful alumni worldwide and unlock new professional opportunities.",
    gradient: "from-rose-500 to-red-500",
  },
];

export default function Features() {
  return (
    <SectionWrapper background="white" id="features">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#1A73E8]"></span>
          <span className="text-sm font-medium text-blue-700">Why Choose Us</span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
          Transform Your Career with <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">Accredian</span>
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          We bridge the gap between academic learning and industry requirements, ensuring you're ready for your next big career leap.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <Card 
            key={index} 
            hoverable 
            className="group relative overflow-hidden hover-lift"
          >
            {/* Gradient Background on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            
            <div className="relative flex flex-col items-start text-left h-full">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg shadow-${feature.gradient.split(' ')[1]}/20 group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-white">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#1A73E8] transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed flex-1">
                {feature.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-[#1A73E8] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
