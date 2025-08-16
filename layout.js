import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User, Mail, Phone, Linkedin, Github } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <style>
        {`
          :root {
            --primary-navy: #1a365d;
            --accent-blue: #3182ce;
            --gold-accent: #f6ad55;
            --text-dark: #2d3748;
            --text-light: #4a5568;
          }
          
          * {
            scroll-behavior: smooth;
          }
          
          .gradient-text {
            background: linear-gradient(135deg, var(--primary-navy) 0%, var(--accent-blue) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .floating-animation {
            animation: float 6s ease-in-out infinite;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          .glow-effect {
            box-shadow: 0 0 20px rgba(49, 130, 206, 0.3);
            transition: box-shadow 0.3s ease;
          }
          
          .glow-effect:hover {
            box-shadow: 0 0 30px rgba(49, 130, 206, 0.5);
          }
        `}
      </style>

      {/* Navigation Header */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Awadh Al-yzidi</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#experience" className="text-slate-600 hover:text-blue-600 transition-colors">Experience</a>
              <a href="#projects" className="text-slate-600 hover:text-blue-600 transition-colors">Projects</a>
              <a href="#skills" className="text-slate-600 hover:text-blue-600 transition-colors">Skills</a>
              <Link 
                to={createPageUrl("Contact")}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Contact
              </Link>
            </div>

            <div className="flex md:hidden items-center space-x-4">
              <a href="mailto:awadhyzidii@gmail.com" className="text-blue-600">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/awadh-alyzidi" target="_blank" rel="noopener noreferrer" className="text-blue-600">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Awadh Al-yzidi</h3>
              <p className="text-slate-400">Software Developer & AI Enthusiast</p>
            </div>
            
            <div className="flex justify-center space-x-6">
              <a href="mailto:awadhyzidii@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Mail className="w-6 h-6" />
              </a>
              <a href="tel:6135013843" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Phone className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/awadh-alyzidi" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-slate-400">© 2025 Awadh Al-yzidi</p>
              <p className="text-sm text-slate-500">Active Reliability Security Clearance</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}