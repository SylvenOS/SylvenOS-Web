"use client";

import { m, Variants } from "motion/react";

export default function HowItWorks() {
  const steps = [
    {
      title: "Join Community",
      description: "Step into our communication channels, introduce yourself, and meet other builders.",
      tag: "01",
      color: "var(--accent)",
    },
    {
      title: "Choose Project",
      description: "Explore the Sylven OS ecosystem to find an active repository that matches your skills.",
      tag: "02",
      color: "var(--accent)",
    },
    {
      title: "Read Documentation",
      description: "Read how the project is built, how to run it and the style guide.",
      tag: "03",
      color: "var(--accent)",
    },
    {
      title: "Pick Issue",
      description: "Claim an open issue or suggest a feature.",
      tag: "04",
      color: "var(--info)",
    },
    {
      title: "Open Pull Request",
      description: "Push your branch and open a transparent pull request detailing your code changes.",
      tag: "05",
      color: "var(--info)",
    },
    {
      title: "Collaborate",
      description: "Iterate constructively through code review cycles, testing validation, and design adjustments.",
      tag: "06",
      color: "var(--info)",
    },
    {
      title: "Become Contributor",
      description: "Your code is officially merged into production. You're now a contributor.",
      tag: "07",
      color: "var(--success)",
      isFinal: true,
    },
  ];

  // Motion Variants
  const containerVariants:Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const stepVariants:Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 60, damping: 15 },
    },
  };

  return (
    <section data-fx="cascade" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  overflow-hidden text-[var(--text)]">

      {/* Title block */}
      <div className="relative z-10 max-w-4xl mx-auto mb-24">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-[var(--glass)] border border-[var(--card-border)] text-[var(--accent)] uppercase tracking-widest mb-4">
          Contributing
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--heading)]">
          How It Works
        </h2>
        <p className="text-base md:text-lg text-[var(--subtitle)] mt-3 max-w-xl">
          From browsing our repositories to getting your first pull request merged.
        </p>
      </div>

      {/* Timeline Wrapper Grid */}
      <div className="relative z-10 max-w-4xl mx-auto">
        
        {/* Continuous Pipeline Visual Connector Track */}
        <div className="absolute left-4 md:left-8 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--info)] to-[var(--success)] opacity-20 pointer-events-none" />

        {/* Dynamic Highlight Progress Bar Overlay */}
        <m.div 
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true, margin: "-140px" }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="absolute left-4 md:left-8 top-2 w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--info)] to-[var(--success)] origin-top pointer-events-none shadow-[var(--glow-primary)]"
        />

        {/* Timeline Stack */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {steps.map((step, index) => (
            <m.div
              key={index}
              variants={stepVariants}
              style={{ '--step-color': step.color } as React.CSSProperties}
              className="group relative flex gap-6 md:gap-12 items-start"
            >
              {/* Step Node Marker Indicator */}
              <div className="relative z-10 flex items-center justify-center flex-shrink-0">
                <m.div 
                  whileInView={{ 
                    borderColor: step.color,
                    boxShadow: step.isFinal ? "var(--glow-logo)" : "0 0 12px rgba(74, 127, 167, 0.2)"
                  }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="w-9 h-9 md:w-16 md:h-16 rounded-[var(--radius-sm)] bg-[var(--bg)] border-2 border-[var(--card-border)] flex items-center justify-center transition-colors duration-[var(--transition-normal)]"
                  style={{ '--tw-border-opacity': '1' } as React.CSSProperties}
                >
                  <span 
                    className="font-mono text-xs md:text-lg font-bold" 
                    style={{ color: step.color }}
                  >
                    {step.tag}
                  </span>
                </m.div>
              </div>

              {/* Step Context Details */}
              <div className="pt-1 md:pt-4 max-w-xl">
                <h3 
                  className="text-lg md:text-2xl font-bold mb-1.5 transition-colors duration-[var(--transition-fast)]"
                  style={{ color: `var(--heading)` }}
                >
                  <span className="group-hover:text-[var(--step-color)] transition-colors duration-[var(--transition-fast)]">
                    {step.title}
                  </span>
                </h3>
                <p className="text-[14px] md:text-base text-[var(--subtitle)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>

      </div>
    </section>
  );
}