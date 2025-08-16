"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Mail, Phone, MapPin, Shield } from "lucide-react";

export default function Hero() {
  const scrollToNext = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-animation"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-animation" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium border-blue-200 text-blue-700">
            <Shield className="w-4 h-4 mr-2" />
            Active Reliability Security Clearance
          </Badge>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">Awadh Al-yzidi</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-4 font-light">
          Software Developer & AI Enthusiast
        </p>

        <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto leading-relaxed">
          Passionate about creating innovative solutions in web development, artificial intelligence, 
          and security systems. Currently pursuing a Master's in AI at University of Ottawa.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <div className="flex items-center gap-2 text-slate-600">
            <Mail className="w-5 h-5" />
            <span>awadhyzidii@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Phone className="w-5 h-5" />
            <span>(613) 501-3843</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin className="w-5 h-5" />
            <span>Ottawa, Canada</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 glow-effect"
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3"
            onClick={scrollToContact}
          >
            Get In Touch
          </Button>
        </div>

        <button 
          onClick={scrollToNext}
          className="animate-bounce text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}