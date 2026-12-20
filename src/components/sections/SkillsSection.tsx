"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Library, Sheet, Wrench, Palette, Languages } from "lucide-react";
import { SectionGlow } from "@/components/ui/section-glow";

// Same groups as the Skills block on the CV, plus office tools
const skillGroups = [
  { label: "Programming Languages", icon: Code, items: ["Python", "R"] },
  {
    label: "Python Libraries",
    icon: Library,
    items: ["pandas", "NumPy", "Matplotlib", "aisuite", "scikit-learn", "XGBoost", "LightGBM"],
  },
  {
    label: "Developer Tools",
    icon: Wrench,
    items: ["Claude Code", "Gemini CLI", "Antigravity", "Git", "VS Code", "Jupyter Notebook", "RStudio"],
  },
  { label: "Office Tools", icon: Sheet, items: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint", "Google Sheets"] },
  { label: "Creative Tools", icon: Palette, items: ["Canva", "Notion", "CapCut"] },
  {
    label: "Languages",
    icon: Languages,
    items: ["Turkish (Native)", "English (Advanced)", "German (Beginner)"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative isolate overflow-hidden py-16 md:py-24 border-t">
      <SectionGlow side="right" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-gradient pb-1 text-heading-sm md:text-heading mb-4">Skills & Expertise</h2>
          <p className="text-body md:text-body-lg text-muted-foreground max-w-3xl mx-auto">
            The languages and tools I work with, grouped as on my CV
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <Card className="py-2">
            <CardContent>
              <dl className="divide-y divide-border">
                {skillGroups.map((group) => (
                  <div key={group.label} className="grid md:grid-cols-[12.5rem_1fr] gap-3 md:gap-6 py-5">
                    <dt className="flex items-center gap-3 self-start">
                      <span className="p-2 icon-tile">
                        <group.icon className="w-4 h-4" />
                      </span>
                      <span className="text-body-sm font-medium text-strong">{group.label}</span>
                    </dt>
                    <dd className="flex flex-wrap gap-2 md:pt-1.5">
                      {group.items.map((item) => (
                        <Badge key={item} variant="outline">{item}</Badge>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card className="bg-elevated border-transparent">
            <CardContent className="p-8">
              <h3 className="text-subheading mb-4">Current Focus</h3>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="outline">Agentic AI</Badge>
                <Badge variant="outline">LLM Applications</Badge>
                <Badge variant="outline">MCP Servers</Badge>
                <Badge variant="outline">Quantitative Finance</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}