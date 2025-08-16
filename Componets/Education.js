import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      degree: "Master of Computer Science - Artificial Intelligence",
      institution: "University of Ottawa",
      location: "Ottawa, Canada",
      period: "2025 - 2027",
      status: "In Progress",
      description: "Specializing in machine learning, deep learning, and AI applications",
      courses: ["Advanced Machine Learning", "Computer Vision", "Natural Language Processing", "AI Ethics"]
    },
    {
      degree: "Bachelor of Computer Science",
      institution: "Carleton University",
      location: "Ottawa, Canada",
      period: "2021 - 2025",
      status: "In Progress",
      description: "Comprehensive computer science education with focus on software engineering",
      courses: ["Data Structures & Algorithms", "Software Engineering", "Database Systems", "Web Development"]
    }
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Education</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            My academic journey in computer science and artificial intelligence
          </p>
        </div>

        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div className="flex items-start gap-4 mb-4 lg:mb-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">{edu.degree}</h3>
                      <div className="flex items-center gap-4 text-slate-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{edu.institution}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant={edu.status === "In Progress" ? "secondary" : "default"}
                    className="px-3 py-1 text-sm"
                  >
                    {edu.status}
                  </Badge>
                </div>

                <p className="text-slate-700 mb-6 leading-relaxed">{edu.description}</p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      Key Courses
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((course, courseIndex) => (
                        <Badge key={courseIndex} variant="outline" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Academic Achievements</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">3.8+</div>
                <div className="text-blue-100">GPA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">Dean's List</div>
                <div className="text-blue-100">Recognition</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">AI Research</div>
                <div className="text-blue-100">Focus Area</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
