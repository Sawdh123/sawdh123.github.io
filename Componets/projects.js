"use client";

import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Calendar, Users } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Alertify - AI Safety Monitoring System",
      period: "Jan 2025 – Present",
      role: "AI Developer / Hardware Lead",
      type: "Ongoing",
      description: "Affordable safety monitoring system using computer vision and AI for small businesses, featuring real-time anomaly detection and cloud analytics.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      achievements: [
        "Implemented computer-vision anomaly detection algorithms",
        "Optimized AI inference for low-power edge devices",
        "Integrated AWS cloud infrastructure for data storage and dashboards",
        "Developed real-time monitoring capabilities for business safety"
      ],
      tags: ["Python", "Computer Vision", "AWS", "IoT", "Edge Computing", "AI"],
      status: "Active Development"
    },
    {
      title: "EchoRoam Autonomous Rescue Rover",
      period: "Mar 2025 (36-hr hackathon)",
      role: "Embedded Software Lead",
      type: "Hackathon Winner",
      description: "Autonomous rover designed for emergency response, featuring ultrasonic mapping and obstacle avoidance to help first responders navigate dangerous environments.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop",
      achievements: [
        "Developed QNX-based Raspberry Pi software stack",
        "Implemented ultrasonic mapping and obstacle avoidance",
        "Created autonomous navigation system for rescue scenarios",
        "Demoed fully-functional rover plotting safe routes"
      ],
      tags: ["C++", "QNX", "Raspberry Pi", "Robotics", "Embedded Systems"],
      status: "Competition Winner"
    },
    {
      title: "FuelEase - Real-Time Inventory System",
      period: "Nov 2024 – Jul 2025",
      role: "Full-Stack Developer",
      type: "Commercial Project",
      description: "Lightweight web application for Aden Oil Refinery to track fuel availability in real-time, optimized for low-bandwidth environments.",
      image: "https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?w=800&h=400&fit=crop",
      achievements: [
        "Built responsive web app for low-bandwidth environments",
        "Implemented real-time inventory tracking system",
        "Set up CI/CD pipeline with AWS EC2/S3 deployment",
        "Optimized performance for remote locations"
      ],
      tags: ["JavaScript", "Node.js", "AWS", "CI/CD", "Real-time Systems"],
      status: "Deployed"
    },
    {
      title: "Neureset EEG Neurofeedback Simulation",
      period: "Jan 2024 – Apr 2024",
      role: "Project Developer",
      type: "University Project",
      description: "Advanced simulation environment for EEG signal processing and neurofeedback training, achieving 99.8% data accuracy in controlled testing.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop",
      achievements: [
        "Developed Qt/C++ tool for real-time EEG processing",
        "Created comprehensive VirtualBox testing environment",
        "Achieved 99.8% data accuracy in signal processing",
        "Implemented advanced neurofeedback algorithms"
      ],
      tags: ["C++", "Qt", "Signal Processing", "VirtualBox", "Neuroscience"],
      status: "Academic Success"
    }
  ];

  const statusColors = {
    "Active Development": "bg-green-100 text-green-800 border-green-200",
    "Competition Winner": "bg-yellow-100 text-yellow-800 border-yellow-200",
    "Deployed": "bg-blue-100 text-blue-800 border-blue-200",
    "Academic Success": "bg-purple-100 text-purple-800 border-purple-200"
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Featured Projects</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Innovative solutions spanning AI, robotics, and web development, 
            showcasing technical expertise and practical problem-solving skills.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className={`${statusColors[project.status]} border`}>
                    {project.status}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-800">{project.title}</h3>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-slate-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span className="font-medium">{project.role}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{project.period}</span>
                  </div>
                </div>
                
                <p className="text-slate-700 leading-relaxed mb-4">{project.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {project.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Learn More
                  </Button>
                  <Button size="sm" variant="outline">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}