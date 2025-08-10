"use client"

import { useEffect, useRef, useState } from "react"

export default function Skills() {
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

  const skillCategories = [
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "ReactJS", "WordPress", "Tailwind CSS", "Figma"],
      color: "blue",
    },
    {
      title: "DevOps/Deployment",
      skills: ["Git", "GitHub", "Vercel", "Jenkins", "DockerHub", "CI/CD"],
      color: "green",
    },
    {
      title: "Cloud",
      skills: ["AWS EC2", "S3", "Route 53", "CloudWatch", "IAM"],
      color: "purple",
    },
    {
      title: "Tools",
      skills: ["Linux", "Terminal", "VS Code", "Shell Scripting"],
      color: "orange",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-50 to-blue-100 border-blue-200",
      green: "from-green-50 to-green-100 border-green-200",
      purple: "from-purple-50 to-purple-100 border-purple-200",
      orange: "from-orange-50 to-orange-100 border-orange-200",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const getSkillColor = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-800 hover:bg-blue-200",
      green: "bg-green-100 text-green-800 hover:bg-green-200",
      purple: "bg-purple-100 text-purple-800 hover:bg-purple-200",
      orange: "bg-orange-100 text-orange-800 hover:bg-orange-200",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section id="skills" ref={ref} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className={`bg-gradient-to-br ${getColorClasses(category.color)} border rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <h3 className="text-xl font-semibold mb-4 text-gray-800">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${getSkillColor(category.color)}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
