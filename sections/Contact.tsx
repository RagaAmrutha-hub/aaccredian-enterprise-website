import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { LeadCaptureForm } from "@/components/form/LeadCaptureForm";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <SectionWrapper background="white" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Contact Info */}
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#1A73E8]"></span>
            <span className="text-sm font-medium text-blue-700">Contact Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Get in <span className="bg-gradient-to-r from-[#1A73E8] to-[#7C3AED] bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 mb-10">
            Have questions about our programs or need help deciding? Speak with our admission counselors to find the right path for your career.
          </p>

          <div className="space-y-6">
            {[
              { 
                icon: <Mail className="w-6 h-6" />, 
                title: "Email Us", 
                content: "admissions@accredian.com",
                subtext: "We'll respond within 24 hours"
              },
              { 
                icon: <Phone className="w-6 h-6" />, 
                title: "Call Us", 
                content: "+1 (555) 123-4567",
                subtext: "Mon-Fri, 9am to 6pm PST"
              },
              { 
                icon: <MapPin className="w-6 h-6" />, 
                title: "Visit Us", 
                content: "123 Innovation Drive, Tech Park, Suite 400, San Francisco, CA 94105",
                subtext: ""
              },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors group">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-[#1A73E8] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-600">{item.content}</p>
                  {item.subtext && (
                    <p className="text-sm text-slate-500 mt-1">{item.subtext}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Lead Form */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl -rotate-2 transform origin-bottom-right"></div>
          <div className="relative bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#7C3AED] flex items-center justify-center text-white">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Request a Callback</h3>
                <p className="text-sm text-slate-500">Our team will get back to you within 24 hours</p>
              </div>
            </div>
            <LeadCaptureForm />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
