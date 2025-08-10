"use client"

import { Github, Linkedin, Mail, Phone } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Pratham Dubey
            </h3>
            <p className="text-gray-400 leading-relaxed">Technical Youth Trainer | Cloud & Web Developer</p>
            <p className="text-gray-400 mt-2">Empowering learning with modern web & cloud tech</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-gray-400 hover:text-white transition-colors duration-200">
                About Me
              </a>
              <a href="#skills" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Skills
              </a>
              <a href="#projects" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Projects
              </a>
              <a href="#experience" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Experience
              </a>
              <a href="#contact" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
            <div className="space-y-3">
              <a
                href="mailto:prathamdubey476@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Mail size={18} />
                prathamdubey476@gmail.com
              </a>
              <a
                href="tel:+919892108662"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Phone size={18} />
                +91 9892108662
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.linkedin.com/in/prathamdubey-cloud-devops-web"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://pratham3333333.github.io/Portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-gray-600 transition-all duration-200 transform hover:scale-110"
                aria-label="GitHub Portfolio"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">© {currentYear} Pratham Brijendra Dubey. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Built with React, Next.js, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
