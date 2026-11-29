"use client";

import { m, Variants } from "motion/react";

export default function Pillars() {
  // Container cascading entry
  const containerVariants:Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  // Card physics
  const cardVariants:Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 60, damping: 16 },
    },
  };

  // List item stagger reveal
  const listVariants:Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 }
    }),
  };

  return (
    <section data-fx="split" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28 bg-[var(--surface)]/10">

      {/* Global Section Header */}
      <div className="relative z-10 max-w-3xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--heading)]">
          The Pillars of Sylven OS
        </h2>
        <div className="w-12 h-[2px] bg-[var(--primary)] mx-auto mt-4 rounded-full opacity-60" />
      </div>

      {/* Split Layout Container */}
      <m.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
      >
        
        {/* Card 1: Mission */}
        <m.div
          variants={cardVariants}
          className="group relative p-8 md:p-10 rounded-[var(--radius-lg)] bg-[var(--surface)]/30 border border-[var(--card-border)] transition-all duration-[var(--transition-normal)] flex flex-col justify-between shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] backdrop-blur-md hover:border-[var(--primary)]"
        >
          <div>
            {/* Top Row: Icon & Label */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono tracking-widest text-[var(--accent)] uppercase font-semibold bg-[var(--glass)] px-2.5 py-1 rounded-[var(--radius-sm)] border border-[var(--card-border)]">
                Our Core Purpose
              </span>
              <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--glass)] border border-[var(--card-border)] flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--hover-bg)] transition-colors duration-[var(--transition-fast)]">
                <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
            </div>

            {/* Heading & 2-3 Sentence Description */}
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[var(--heading)] group-hover:text-[var(--accent)] transition-colors duration-[var(--transition-fast)]">
              Mission
            </h3>
            <p className="text-base leading-relaxed text-[var(--subtitle)] mb-8">
              We run an open community where developers learn by building useful software together, closing the gap between theory and real work.
            </p>

            {/* Divider */}
            <div className="h-[1px] bg-gradient-to-r from-[var(--card-border)] to-transparent mb-6 opacity-60" />

            {/* Subheading Label */}
            <h4 className="text-xs uppercase font-mono tracking-wider text-[var(--disabled)] mb-4">
              Focus Areas
            </h4>

            {/* Bullet Points */}
            <ul className="space-y-3 mb-10">
              {[
                "Build production-ready open-source projects",
                "Help contributors gain real-world experience",
                "Encourage collaboration across all skill levels",
              ].map((text, index) => (
                <m.li
                  custom={index}
                  variants={listVariants}
                  key={index}
                  className="flex items-start gap-3 text-[14px] md:text-base text-[var(--muted)]"
                >
                  <span className="text-[var(--success)] font-medium mt-0.5 select-none">✓</span>
                  <span>{text}</span>
                </m.li>
              ))}
            </ul>
          </div>

          {/* Small Footer Label */}
          <div className="text-xs font-mono text-[var(--disabled)] tracking-wider mt-auto pt-4 border-t border-[var(--card-border)]/30">
            Learn • Build • Educate
          </div>
        </m.div>


        {/* Card 2: Vision */}
        <m.div
          variants={cardVariants}
          className="group relative p-8 md:p-10 rounded-[var(--radius-lg)] bg-[var(--surface)]/30 border border-[var(--card-border)] transition-all duration-[var(--transition-normal)] flex flex-col justify-between shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] backdrop-blur-md hover:border-[var(--info)]"
        >
          <div>
            {/* Top Row: Icon & Label */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono tracking-widest text-[var(--info)] uppercase font-semibold bg-[var(--glass)] px-2.5 py-1 rounded-[var(--radius-sm)] border border-[var(--card-border)]">
                Our North Star
              </span>
              <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--glass)] border border-[var(--card-border)] flex items-center justify-center text-[var(--info)] group-hover:bg-[var(--glass)] transition-colors duration-[var(--transition-fast)]">
                <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.2 7.8 13.4 13.4 7.8 16.2 10.6 10.6 16.2 7.8" />
                </svg>
              </div>
            </div>

            {/* Heading & 2-3 Sentence Description */}
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[var(--heading)] group-hover:text-[var(--info)] transition-colors duration-[var(--transition-fast)]">
              Vision
            </h3>
            <p className="text-base leading-relaxed text-[var(--subtitle)] mb-8">
              To become one of the world&apos;s most respected open-source communities for learning engineering, where contributing is a way into the profession for people anywhere.
            </p>

            {/* Divider */}
            <div className="h-[1px] bg-gradient-to-r from-[var(--card-border)] to-transparent mb-6 opacity-60" />

            {/* Subheading Label */}
            <h4 className="text-xs uppercase font-mono tracking-wider text-[var(--disabled)] mb-4">
              Future Goals
            </h4>

            {/* Bullet Points */}
            <ul className="space-y-3 mb-10">
              {[
                "A global decentralized community of builders",
                "Open engineering knowledge accessible to everyone",
                "Tools that last and are genuinely useful",
              ].map((text, index) => (
                <m.li
                  custom={index}
                  variants={listVariants}
                  key={index}
                  className="flex items-start gap-3 text-[14px] md:text-base text-[var(--muted)]"
                >
                  <span className="text-[var(--info)] font-medium mt-0.5 select-none">✓</span>
                  <span>{text}</span>
                </m.li>
              ))}
            </ul>
          </div>

          {/* Small Footer Label */}
          <div className="text-xs font-mono text-[var(--disabled)] tracking-wider mt-auto pt-4 border-t border-[var(--card-border)]/30">
            Since 2026
          </div>
        </m.div>

      </m.div>
    </section>
  );
}