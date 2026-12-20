"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, TrendingUp, BarChart3, Bitcoin, Landmark } from "lucide-react";
import { SectionGlow } from "@/components/ui/section-glow";

const projects = [
  {
    title: "Credit Risk and Econometric Modeling in R",
    description: "An econometrics project in R from my exchange at the University of Tübingen (Aug. 2026). It models loan default on 45,000 loan applications, tests how the estimators behave with Monte Carlo simulations, and fits time-series models to China's CO2 emissions.",
    icon: Landmark,
    status: "Completed",
    technologies: ["R", "Logit", "Maximum Likelihood", "Monte Carlo Simulation", "Time Series Analysis"],
    features: [
      "Compared a linear probability model with logit on 45,000 loan applications, using average partial effects and robust standard errors",
      "Diagnosed quasi-complete separation in the logit model",
      "Checked estimator bias, variance and MSE, and test power curves, against asymptotic theory with Monte Carlo simulations",
      "Implemented Bernoulli maximum likelihood estimation with numerical optimization",
      "Modeled China's CO2 emissions growth with AR models, using ADF tests, AIC/BIC lag selection and Ljung-Box diagnostics"
    ]
  },
  {
    title: "Bitcoin's 21M Cap vs. Inflation Targeting",
    description: "A seminar paper for Topics in Crypto at the University of Tübingen (Aug. 2026). It asks whether Bitcoin's fixed supply of 21 million coins solves the time-inconsistency problem that inflation targeting was designed to address.",
    icon: Bitcoin,
    status: "Completed",
    technologies: ["Monetary Economics", "Economic History", "Academic Research"],
    features: [
      "Framed the time-inconsistency problem using Kydland-Prescott, Barro-Gordon, and Bernanke-Mishkin",
      "Compared the two regimes by their escape clauses, using interwar gold standard evidence",
      "Applied Fisher's debt-deflation theory to a fixed-supply currency",
      "Concluded that a fixed supply strengthens commitment but is an inferior monetary rule: debt-deflation risk, extreme price volatility, and a shrinking fee base for network security"
    ]
  },
  {
    title: "Algorithmic Trading System",
    description: "A quantitative trading engine applying the economic theory of Hysteresis to reduce market noise and whipsaw trades. Features a production-ready ML pipeline deployed 24/7 on AWS EC2. (actively developed in 2025; not currently maintained)",
    icon: TrendingUp,
    status: "Paused",
    technologies: ["Python", "XGBoost", "Scikit-learn", "Pandas", "NumPy", "AWS EC2", "Quantitative Finance"],
    features: [
      "Signal refinement using an XGBoost Classifier trained on RSI, MACD, and OBV indicators",
      "Live Binance API integration via CCXT for automated trade execution",
      "Hysteresis-based entry/exit logic to maintain momentum-driven positions and filter volatility",
      "Automated model deployment infrastructure",
      "Custom model serialization (model.json)",
      "Backtesting validation pipeline"
    ],
    github: "https://github.com/gokturkcolak/algorithmic-trading-system"
  },
  {
    title: "Macroeconomic Analysis of the U.S. Economy (2008-2023)",
    description: "Conducted comprehensive 15-year macroeconomic analysis using official data sources and 20+ academic reports. Analyzed key economic indicators and evaluated policy impacts across four major economic phases including Great Recession and COVID-19.",
    icon: BarChart3,
    status: "Completed",
    technologies: ["Economic Analysis", "Data Analysis", "Academic Research", "Excel"],
    features: [
      "Comprehensive 15-year macroeconomic analysis using official data sources and 20+ academic reports",
      "Analyzed key economic indicators including GDP, inflation, unemployment, public debt, and productivity trends",
      "Evaluated policy impacts across four major economic phases including Great Recession and COVID-19",
      "Produced structured academic report with detailed financial data tables and policy assessments"
    ]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative isolate overflow-hidden py-16 md:py-24 border-t">
      <SectionGlow side="left" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-gradient pb-1 text-heading-sm md:text-heading mb-4">Featured Projects</h2>
          <p className="text-body md:text-body-lg text-muted-foreground max-w-3xl mx-auto">
            A showcase of my work in quantitative finance, data analysis, and economic research
          </p>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 icon-tile">
                        <project.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle>{project.title}</CardTitle>
                        <Badge variant={project.status === "Ongoing" ? "default" : "secondary"} className="mt-2">
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed mt-4">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="eyebrow mb-3">Key Features</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="eyebrow mb-3">Tools & Methods</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    {project.github && (
                      <Button variant="outline" size="sm" className="gap-2" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                      </Button>
                    )}

                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}