import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Junior Software Developer",
      company: "Public Services and Procurement Canada",
      location: "Ottawa, ON",
      period: "May 2025 – Aug 2025",
      type: "Government",
      description: "Developed accessible, standards-compliant Java web applications adhering to GCWeb and AODA guidelines.",
      achievements: [
        "Developed accessible Java web applications following government standards",
        "Managed Agile workflows using Jira, Bitbucket, and MyEclipse",
        "Consistently delivered 1-2 user stories per sprint and resolved 3-5 tickets weekly",
        "Led team-wide QA responsibilities and code review processes"
      ],
      tags: ["Java", "Web Development", "Agile", "Accessibility", "Government Standards"]
    },
    {
      title: "Technical Support Specialist",
      company: "Elections Canada",
      location: "Ottawa, ON",
      period: "Feb 2025 – Apr 2025",
      type: "Government",
      description: "Provided technical support for election systems with focus on security and compliance.",
      achievements: [
        "Resolved 85% of ~100 daily calls on first contact across multiple platforms",
        "Handled Windows, macOS, iOS, and Android troubleshooting",
        "Ensured PIPEDA-compliant handling of sensitive election data",
        "Diagnosed authentication, browser, and network issues"
      ],
      tags: ["Technical Support", "Multi-platform", "Data Privacy", "Customer Service"]
    },
    {
      title: "Technician I – Security",
      company: "Paladin Technologies",
      location: "Ottawa, ON",
      period: "Apr 2024 – Oct 2024",
      type: "Private Sector",
      description: "Specialized in security systems development for high-clearance government facilities.",
      achievements: [
        "Developed and customized security software for prisons and courts",
        "Collaborated with senior engineers on system integrations",
        "Deployed Docker and VM environments for improved scalability",
        "Conducted compliance audits against security standards"
      ],
      tags: ["Security Systems", "Docker", "Hardware Integration", "Compliance"]
    },
    {
      title: "Teaching Assistant",
      company: "Carleton University",
      location: "Ottawa, ON",
      period: "Jan 2023 – Apr 2023",
      type: "Academic",
      description: "Supported students in advanced C++ object-oriented programming concepts.",
      achievements: [
        "Tutored 60+ students in C++ OOP concepts",
        "Covered inheritance, polymorphism, and memory management",
        "Led weekly tutorial sessions and marked assignments",
        "Improved student understanding of complex programming concepts"
      ],
      tags: ["C++", "OOP", "Teaching", "Mentoring", "Academic Support"]
    }
  ];

  const typeColors = {
    "Government": "bg-blue-100 text-blue-800 border-blue-200",
    "Private Sector": "bg-green-100 text-green-800 border-green-200",
    "Academic": "bg-purple-100 text-purple-800 border-purple-200"
  };

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Work Experience</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A diverse background spanning government, private sector, and academic environments, 
            with expertise in security systems, web development, and technical support.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-slate-800">{exp.title}</h3>
                      <Badge variant="outline" className={`${typeColors[exp.type]} border`}>
                        {exp.type}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-slate-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                    
                    <p className="text-slate-700 leading-relaxed mb-4">{exp.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-3">Key Achievements</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}