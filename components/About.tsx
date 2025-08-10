"use client"

import { useEffect, useRef, useState } from "react"
import { Code, Cloud, Users } from "lucide-react"

export default function About() {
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

  return (
    <section id="about" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                Recent IT graduate with strong foundations in cloud computing, web development, and DevOps. Certified
                AWS Cloud Practitioner with experience in Linux, networking, Python, and frontend technologies like
                ReactJS, Tailwind CSS, and Figma.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                I'm passionate about empowering others through technology education and creating innovative solutions
                that bridge the gap between complex technical concepts and practical applications.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  AWS Certified
                </span>
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                  Full Stack Developer
                </span>
                <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                  Technical Trainer
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                <Code className="text-blue-600 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Web Development</h3>
                <p className="text-gray-600">
                  Creating responsive, modern web applications with React, Tailwind CSS, and modern JavaScript.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                <Cloud className="text-purple-600 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Cloud Computing</h3>
                <p className="text-gray-600">
                  AWS certified professional with expertise in EC2, S3, CloudWatch, and cloud architecture.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                <Users className="text-green-600 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Technical Training</h3>
                <p className="text-gray-600">
                  Empowering youth with modern web and cloud technologies through hands-on training programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
