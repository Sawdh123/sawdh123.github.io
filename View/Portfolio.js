"use client";

import React from "react";
import Navigation from "../Componets/navigation";
import Hero from "../Componets/hero";
import About from "../Componets/about";
import Experience from "../Componets/experince";
import Projects from "../Componets/projects";
import Skills from "../Componets/skills";
import Education from "../Componets/Education";
import Contact from "../Componets/contact";

export default function Portfolio() {
  return (
    <div className="overflow-hidden">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </div>
  );
}