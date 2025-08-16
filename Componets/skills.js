import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Cloud, Wrench } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      color: "bg-blue-500",
      skills: [
        { name: "Java", level: "Expert", years: "4+" },
        { name: "Python", level: "Advanced", years: "3+" },
        { name: "C/C++", level: "Advanced", years: "3+" },
        { name: "JavaScript", level: "Advanced", years: "2+" },
        { name: "SQL", level: "Intermediate", years: "2+" }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: Database,
      color: "bg-green-500",
      skills: [
        { name: "Spring Boot", level: "Advanced", years: "2+" },
        { name: "React", level: "Advanced", years: "2+" },
        { name: "Node.js", level: "Intermediate", years: "2+" },
        { name: "Hibernate", level: "Intermediate", years: "1+" },
        { name: "Qt", level: "Intermediate", years: "1+" }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      color: "bg-purple-500",
      skills: [
        { name: "AWS (EC2, S3)", level: "Advanced", years: "2+" },
        { name: "Docker", level: "Advanced", years: "2+" },
        { name: "Git", level: "Expert", years: "4+" },
        { name: "CI/CD Pipelines", level: "Intermediate", years: "1+" },
        { name: "Linux", level: "Advanced", years: "3+" }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      color: "bg-orange-500",
      skills: [
        { name: "Jira", level: "Advanced", years: "1+" },
        { name: "Bitbucket", level: "Advanced", years: "1+" },
        { name: "PostgreSQL", level: "Intermediate", years: "2+" },
        { name: "Raspberry Pi", level: "Advanced", years: "2+" },
        { name: "VirtualBox", level: "Intermediate", years: "2+" }
      ]
    }
  ];

  const levelColors = {
    "Expert": "bg-green-100 text-green-800",
    "Advanced": "bg-blue-100 text-blue-800",
    "Intermediate": "bg-yellow-100 text-yellow-800"
  };

  const specializations = [
    "Web Application Development",
    "Artificial Intelligence & Machine Learning",
    "Security Systems Integration",
    "Embedded Systems Programming",
    "Government Standards Compliance",
    "Accessibility (AODA) Implementation",
    "Real-time System Development",
    "Cloud Architecture & Deployment"
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Technical Skills</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A comprehensive toolkit built through academic study, government work, 
            and hands-on project development across diverse technical domains.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 ${category.color} rounded-xl flex items-center justify-center`}>
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800">{category.title}</h3>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                          <span className="text-xs text-slate-500">{skill.years}</span>
                        </div>
                        <Badge variant="secondary" className={`${levelColors[skill.level]} text-xs`}>
                          {skill.level}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <h3 className="text-2xl font-bold text-slate-800 text-center">Areas of Specialization</h3>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {specializations.map((spec, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm font-medium text-slate-700">{spec}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <Card className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Always Learning</h3>
              <p className="text-blue-100">
                Currently expanding expertise in AI/ML, pursuing Master's in Interdisciplinary Artificial Intelligence
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}