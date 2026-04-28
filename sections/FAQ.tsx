"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What is the admission process?",
    answer: "The admission process is simple. First, you submit an online application. Then, our admission counselors will review your profile. Shortlisted candidates may need to attend a brief interview before the final offer is made.",
  },
  {
    question: "Do you provide placement assistance?",
    answer: "Yes, we provide 100% placement assistance. This includes resume building, mock interviews, career mentoring, and exclusive access to our hiring partner network.",
  },
  {
    question: "Are the classes recorded if I miss one?",
    answer: "Absolutely! All our live sessions are recorded and made available on your student dashboard within 24 hours, so you can catch up at your convenience.",
  },
  {
    question: "What is the duration of the programs?",
    answer: "Program durations vary from 6 to 12 months depending on the specific track you choose. All programs are designed to accommodate working professionals with weekend classes.",
  },
  {
    question: "Is there any financial aid available?",
    answer: "We offer flexible EMI options and occasional scholarships based on merit and need. Please speak with an admission counselor for the latest offers.",
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <SectionWrapper background="slate" id="faq">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#1A73E8]"></span>
          <span className="text-sm font-medium text-blue-700">FAQ</span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
          Frequently Asked <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">Questions</span>
        </h2>
        <p className="text-lg text-slate-600">
          Find answers to common questions about our programs, admissions, and career support.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={cn(
                "border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:shadow-lg",
                isOpen ? "shadow-xl border-blue-200" : "hover:border-slate-300"
              )}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group"
                onClick={() => toggleFaq(index)}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                    isOpen ? "bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] text-white" : "bg-slate-100 text-slate-500 group-hover:bg-blue-50"
                  )}>
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "font-semibold text-lg pr-4",
                    isOpen ? "text-[#1A73E8]" : "text-slate-900 group-hover:text-[#1A73E8] transition-colors"
                  )}>
                    {faq.question}
                  </span>
                </div>
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  isOpen ? "bg-[#1A73E8] text-white" : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#1A73E8]"
                )}>
                  <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", isOpen && "rotate-180")} />
                </div>
              </button>
              
              <div 
                className={cn(
                  "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                  isOpen ? "max-h-40 pb-6 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="pl-14">
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
