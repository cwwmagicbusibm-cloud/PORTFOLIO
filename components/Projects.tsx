"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "AWS Static Website with EC2 + CloudWatch",
      description:
        "Deployed a static website on AWS EC2 with CloudWatch monitoring for performance tracking and automated scaling.",
      tech: ["AWS EC2", "CloudWatch", "HTML/CSS", "JavaScript"],
      link: "#",
    },
    {
      title: "CI/CD Pipeline using AWS CodeDeploy",
      description: "Implemented automated deployment pipeline using AWS CodeDeploy for seamless application delivery.",
      tech: ["AWS CodeDeploy", "Jenkins", "Git", "Docker"],
      link: "#",
    },
    {
      title: "React Portfolio Site",
      description:
        "Modern, responsive portfolio website built with React and Tailwind CSS featuring smooth animations.",
      tech: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
      link: "https://pratham3333333.github.io/Portfolio/",
    },
    {
      title: "CSS Animated UI Components",
      description: "Collection of reusable UI components with smooth CSS animations and hover effects.",
      tech: ["HTML", "CSS", "JavaScript", "Animation"],
      link: "#",
    },
    {
      title: "API Data Fetch & Display Module",
      description: "Dynamic web application that fetches and displays data from external APIs with error handling.",
      tech: ["JavaScript", "REST API", "JSON", "CSS"],
      link: "#",
    },
    {
      title: "Drag-and-Drop To-Do List",
      description: "Interactive task management application with drag-and-drop functionality and local storage.",
      tech: ["JavaScript", "HTML5", "CSS3", "Local Storage"],
      link: "#",
    },
    {
      title: "Interactive Learning Page",
      description: "Educational web platform with interactive elements and progress tracking for enhanced learning.",
      tech: ["React", "JavaScript", "CSS", "Interactive Design"],
      link: "#",
    },
    {
      title: "Cursor Follower Animation",
      description:
        "Creative web animation that creates engaging cursor-following effects using modern CSS and JavaScript.",
      tech: ["JavaScript", "CSS Animation", "HTML5", "Interactive"],
      link: "#",
    },
  ]

  return (
    <section id="projects" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm font-medium">View Project</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
