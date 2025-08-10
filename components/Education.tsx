"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Award } from "lucide-react"

export default function Education() {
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

  const education = [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "RJ College",
      grade: "CGPA 8.4",
      period: "2020 - 2023",
      description:
        "Comprehensive study of computer science fundamentals, programming, database management, and software engineering principles.",
      color: "blue",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Ramanand Arya DAV",
      grade: "81%",
      period: "2018 - 2020",
      description:
        "Science stream with focus on Mathematics, Physics, and Chemistry, building strong analytical and problem-solving skills.",
      color: "purple",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sandesh Vidyalaya",
      grade: "70.6%",
      period: "2018",
      description: "Foundation education with emphasis on core subjects and extracurricular activities.",
      color: "green",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-50 to-blue-100 border-blue-200",
      purple: "from-purple-50 to-purple-100 border-purple-200",
      green: "from-green-50 to-green-100 border-green-200",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const getIconColor = (color: string) => {
    const colors = {
      blue: "text-blue-600",
      purple: "text-purple-600",
      green: "text-green-600",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section id="education" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {education.map((edu, index) => (
              <div
                key={edu.degree}
                className={`bg-gradient-to-br ${getColorClasses(edu.color)} border rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className={`${getIconColor(edu.color)}`} size={32} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 leading-tight">{edu.degree}</h3>
                    <p className="text-gray-600 text-sm">{edu.period}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-1">{edu.institution}</h4>
                  <div className="flex items-center gap-2">
                    <Award className={`${getIconColor(edu.color)}`} size={16} />
                    <span className="font-medium text-gray-700">{edu.grade}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
