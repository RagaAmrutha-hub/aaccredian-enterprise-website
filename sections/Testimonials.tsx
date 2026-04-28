import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Product Manager at TechCorp",
    content: "The curriculum is exceptionally well-structured. It gave me the practical insights I needed to transition into a senior management role smoothly.",
    rating: 5,
    initial: "S",
    color: "from-purple-500 to-violet-600",
    company: "Google"
  },
  {
    name: "David Chen",
    role: "Data Scientist",
    content: "Accredian's faculty is top-notch. The live sessions and real-world case studies made complex concepts easy to grasp and apply.",
    rating: 5,
    initial: "D",
    color: "from-blue-500 to-cyan-600",
    company: "Meta"
  },
  {
    name: "Priya Sharma",
    role: "Marketing Director",
    content: "The career support team was phenomenal. They helped me revamp my resume and prepare for interviews, resulting in a 40% salary hike.",
    rating: 5,
    initial: "P",
    color: "from-green-500 to-emerald-600",
    company: "Amazon"
  }
];

export default function Testimonials() {
  return (
    <SectionWrapper background="white" id="testimonials">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#1A73E8]"></span>
          <span className="text-sm font-medium text-blue-700">Testimonials</span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
          Hear From Our <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">Alumni</span>
        </h2>
        <p className="text-lg text-slate-600">
          Discover how our programs have transformed careers and helped professionals achieve their ambitious goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {testimonials.map((testimonial, index) => (
          <Card 
            key={index} 
            hoverable 
            className="group relative overflow-hidden h-full"
          >
            {/* Quote Icon */}
            <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <Quote className="w-5 h-5 text-slate-400" />
            </div>
            
            <div className="relative flex flex-col h-full">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-700 italic leading-relaxed flex-1 mb-6 relative">
                <span className="text-4xl absolute -top-2 -left-1 text-blue-200 font-serif">"</span>
                {testimonial.content}
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-100">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center font-bold text-xl text-white shadow-lg`}>
                  {testimonial.initial}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-[#1A73E8] transition-colors">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                  <p className="text-xs font-medium text-[#1A73E8] mt-1">{testimonial.company}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
