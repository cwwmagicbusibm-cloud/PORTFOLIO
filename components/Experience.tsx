"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, Calendar } from "lucide-react"

export default function Experience() {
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

  const experiences = [
    {
      title: "Web Development Trainer",
      company: "Magic Bus India Foundation",
      period: "2023 - Present",
      description:
        "Training youth in modern web development technologies including HTML, CSS, JavaScript, and React. Developed curriculum and hands-on projects to enhance practical skills.",
      skills: ["Web Development Training", "Curriculum Development", "Youth Mentoring", "Project-based Learning"],
    },
    {
      title: "Cloud Computing Intern",
      company: "Tech Company",
      period: "2023",
      description:
        "Gained hands-on experience with AWS services, implemented cloud solutions, and worked on infrastructure automation projects.",
      skills: ["AWS Services", "Cloud Architecture", "Infrastructure Automation", "DevOps Practices"],
    },
    {
      title: "Instructor",
      company: "RJ College",
      period: "2022 - 2023",
      description:
        "Taught computer science fundamentals and programming concepts to undergraduate students. Focused on practical application of theoretical knowledge.",
      skills: ["Teaching", "Computer Science", "Programming", "Student Mentoring"],
    },
  ]

  return (
    <section id="experience" ref={ref} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience Timeline
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.title}
                  className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="text-blue-600" size={20} />
                        <h3 className="text-xl font-semibold text-gray-800">{exp.title}</h3>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="text-gray-400" size={16} />
                        <span className="text-gray-600 font-medium">{exp.company}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">{exp.period}</span>
                      </div>

                      <p className="text-gray-600 mb-4 leading-relaxed">{exp.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
