import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, Award, Code } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "Computer Science at Carleton University, pursuing AI Master's at University of Ottawa",
      color: "bg-blue-500"
    },
    {
      icon: Briefcase,
      title: "Government Experience",
      description: "Software Developer at Public Services and Procurement Canada with security clearance",
      color: "bg-indigo-500"
    },
    {
      icon: Award,
      title: "Innovation Focus",
      description: "AI-powered security systems, autonomous robotics, and accessible web applications",
      color: "bg-purple-500"
    },
    {
      icon: Code,
      title: "Technical Versatility",
      description: "Full-stack development, embedded systems, cloud computing, and DevOps practices",
      color: "bg-cyan-500"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">About Me</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            I'm a dedicated software developer with a passion for creating innovative solutions 
            that bridge the gap between cutting-edge technology and real-world applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              Currently finishing my Computer Science degree at Carleton University while working 
              as a Junior Software Developer at Public Services and Procurement Canada. My experience 
              spans from government web applications to autonomous rescue systems.
            </p>
            
            <p className="text-lg text-slate-700 leading-relaxed">
              What drives me is the intersection of artificial intelligence and practical applications. 
              Whether it's developing accessible government websites, creating AI-powered security systems, 
              or building autonomous rovers for emergency response, I thrive on projects that make a real impact.
            </p>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-3 py-1">Canadian Citizen</Badge>
              <Badge variant="secondary" className="px-3 py-1">Security Clearance</Badge>
              <Badge variant="secondary" className="px-3 py-1">AI Enthusiast</Badge>
              <Badge variant="secondary" className="px-3 py-1">Full-Stack Developer</Badge>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Current Focus</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Master's in Artificial Intelligence (2025-2027)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>AI-Powered Security Systems Development</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Government Web Application Development</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Edge Computing & IoT Solutions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardContent className="p-6">
                <div className={`w-12 h-12 ${highlight.color} rounded-xl flex items-center justify-center mb-4`}>
                  <highlight.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-slate-800">{highlight.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}