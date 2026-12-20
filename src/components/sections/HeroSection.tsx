"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Kaggle } from "@/components/icons/Kaggle";

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-[85vh] flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="glass inline-flex items-center gap-2 rounded-pills border px-3 py-1 font-mono text-label text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              Open for internships and collaborations
            </span>
          </motion.div>

          <motion.h1
            className="text-gradient pb-2 text-[48px] leading-none tracking-[-0.022em] md:text-display"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Göktürk Çolak
          </motion.h1>

          <motion.p
            className="eyebrow md:text-body-sm max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Economics Student & aspiring Data Scientist
          </motion.p>

          <motion.p
            className="text-body md:text-body-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Economics student at Istanbul University. I use R and Python to model
            credit risk, time series and trading strategies.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button variant="accent" size="lg" asChild>
              <a href="/cv.pdf" download="Gokturk_Colak_CV.pdf">
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </Button>

            <div className="flex gap-3">
              <Button variant="outline" size="icon" asChild>
                <a href="https://github.com/gokturkcolak" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="https://www.kaggle.com/gokturkcolak" target="_blank" rel="noopener noreferrer">
                  <Kaggle className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="mailto:gokturkcolakdev@gmail.com">
                  <Mail className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="https://www.linkedin.com/in/gokturkcolak" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Glow: large blurred brand-colored blobs behind the name, drifting slowly */}
        <div className="hidden dark:block absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[min(1100px,140vw)] h-[620px]">
          <div className="absolute left-[8%] top-[10%] w-[55%] h-[70%] rounded-full bg-brand blur-[110px] opacity-45 dark:opacity-40 motion-safe:animate-drift" />
          <div className="absolute right-[6%] top-[22%] w-[45%] h-[65%] rounded-full bg-brand-dark blur-[120px] opacity-30 dark:opacity-35 motion-safe:animate-drift-slow" />
          <div className="absolute left-[30%] top-[38%] w-[38%] h-[50%] rounded-full bg-brand-light blur-[100px] opacity-25 dark:opacity-20 motion-safe:animate-drift" />
        </div>
      </div>
    </section>
  );
}