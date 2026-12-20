"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, Calendar } from "lucide-react";
import { SectionGlow } from "@/components/ui/section-glow";

const workExperiences = [
  {
    title: "Undergraduate Research Assistant",
    company: "Istanbul University Department of Informatics",
    location: "Vezneciler, Istanbul",
    period: "November 2023 – June 2024",
    type: "Internship",
    icon: Briefcase,
    achievements: [
      "Delivered a complete database of MIS department heads covering all 81 provinces as part of a 3-person team",
      "Produced standardized research datasets by collecting, cleaning, and standardizing data in Excel and Google Sheets"
    ]
  }
];

const studentActivities = [
  {
    title: "Researcher",
    company: "Istanbul University Young Investors Club (Genç Yatırımcılar Kulübü)",
    location: "Istanbul, TR",
    period: "October 2025 – Present",
    type: "Student Club",
    icon: Users,
    achievements: [
      "Work with the team to gather financial data and share market news",
      "Take part in finance workshops and talks on markets and investing",
      "Stay updated on the latest trends in the crypto and stock markets"
    ]
  },
  {
    title: "Vice President",
    company: "Istanbul University Data Club",
    location: "Istanbul, TR",
    period: "October 2023 – October 2024",
    type: "Student Club",
    icon: Users,
    achievements: [
      "Managed new member recruitment and onboarding",
      "Organized a company visit to IBB Data Laboratory and handled communication with their team",
      "Volunteered at the 22nd Academic Informatics Conference, assisting speakers and event operations",
      "Focused on technology and innovation trends"
    ]
  }
];

const certifications = [
  {
    name: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic",
    year: "2026",
    category: "AI"
  },
  {
    name: "Machine Learning for Time Series Data in Python",
    issuer: "DataCamp",
    year: "2026",
    category: "Data Science"
  },
  {
    name: "Exploratory Data Analysis in R",
    issuer: "DataCamp",
    year: "2025",
    category: "Data Science"
  },
  {
    name: "Next Generation Banking Simulation",
    issuer: "İşbank",
    year: "2024",
    category: "Banking"
  },
  {
    name: "Digital Banking",
    issuer: "İşbank ProSchool",
    year: "2024",
    category: "Banking"
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative isolate overflow-hidden py-16 md:py-24 border-t">
      <SectionGlow side="left" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-gradient pb-1 text-heading-sm md:text-heading mb-4">Experience & Teamwork</h2>
          <p className="text-body md:text-body-lg text-muted-foreground max-w-3xl mx-auto">
            Professional experience and student activities that shaped my analytical and organizational skills
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Experience Timeline */}
          <div className="lg:col-span-2 space-y-8">
            {/* Work Experience */}
            <div className="space-y-6">
              <h3 className="text-heading-sm mb-6">Work Experience</h3>
              {workExperiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 icon-tile">
                          <exp.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <CardTitle>{exp.title}</CardTitle>
                            <Badge variant="outline">{exp.type}</Badge>
                          </div>
                          <CardDescription className="text-base font-medium text-foreground">
                            {exp.company}
                          </CardDescription>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.period}
                            </span>
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <h4 className="eyebrow mb-3">Key Achievements</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Student Activities */}
            <div className="space-y-6">
              <h3 className="text-heading-sm mb-6">Student Activities</h3>
              {studentActivities.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 icon-tile">
                          <exp.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <CardTitle>{exp.title}</CardTitle>
                            <Badge variant="outline">{exp.type}</Badge>
                          </div>
                          <CardDescription className="text-base font-medium text-foreground">
                            {exp.company}
                          </CardDescription>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.period}
                            </span>
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <h4 className="eyebrow mb-3">Key Achievements</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-heading-sm mb-6">Certifications</h3>
              <Card>
                <CardHeader>
                  <CardTitle>Training & Certifications</CardTitle>
                  <CardDescription>
                    Continuous learning in finance and technology
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="border-l border-border pl-4 pb-3">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-sans text-body-sm font-medium">{cert.name}</h4>
                        <Badge variant="outline" className="text-xs flex-shrink-0">{cert.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      <p className="text-xs text-muted-foreground">{cert.year}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}