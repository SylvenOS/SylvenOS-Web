"use client";

import { m, Variants } from "motion/react";
import { CONTRIBUTION_STEPS } from "@/lib/data/contributionSteps";

export default function HowCommunityWorks() {
  // Cascading animation settings for the timeline progression
  const containerVariants:Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants:Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 75,
        damping: 15,
      },
    },
  };

  const dynamicLineVariants:Variants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { duration: 2, ease: "easeInOut" },
    },
  };

  const steps = CONTRIBUTION_STEPS;

  return (
    <section data-fx="cascade" id="guide" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  overflow-hidden text-[var(--text)]">
      {/* Structural Ambient Background Flow Element */}
      <div 
        className="absolute bottom-0 right-10 w-[700px] h-[450px] rounded-full filter blur-[150px] opacity-[0.1] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, var(--primary) 0%, transparent 80%)" }}
      />
      
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <m.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[var(--accent)] uppercase px-3 py-1 bg-[var(--glass)] border border-[var(--card-border)] rounded-full inline-block mb-4"
          >
            Getting started
          </m.span>
          
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--heading)] mb-6"
          >
            How the Community Works
          </m.h2>
          
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-[var(--subtitle)] leading-relaxed"
          >
            Wondering how to make your first contribution? Here are the steps, from setting up to becoming a maintainer.
          </m.p>
        </div>

        {/* Vertical Structured Journey Timeline */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative max-w-3xl mx-auto pl-6 sm:pl-10 space-y-10"
        >
          {/* Central Structural Connecting Timeline Backbone */}
          <div className="absolute left-[3px] sm:left-[7px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[var(--info)] via-[var(--primary)] via-[var(--logo)] to-[var(--success)] opacity-20 origin-top">
            <m.div variants={dynamicLineVariants} className="w-full h-full bg-inherit" />
          </div>

          {steps.map((step, idx) => (
            <m.div
              key={idx}
              variants={itemVariants}
              className="relative group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 p-5 sm:p-6 rounded-[var(--radius-md)] border border-transparent hover:border-[var(--card-border)] hover:bg-[var(--gradient-surface)] hover:shadow-[var(--shadow-sm)] transition-all duration-[var(--transition-fast)]"
            >
              {/* Timeline Connector Bullet Pin */}
              <div className="absolute -left-[27px] sm:-left-[37px] top-8 z-20 flex items-center justify-center">
                <div 
                  className="w-[10px] h-[10px] sm:w-3 sm:h-3 rounded-full bg-[var(--bg)] border-2 transition-transform duration-[var(--transition-fast)] group-hover:scale-125"
                  style={{ borderColor: step.color, boxShadow: `0 0 8px ${step.color}` }}
                />
              </div>

              {/* Left Segment: Badge & Title */}
              <div className="md:col-span-4 flex flex-row md:flex-col items-baseline md:items-start gap-3 md:gap-1">
                <span 
                  className="font-mono text-xs font-bold tracking-wider uppercase opacity-60 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                  style={{ color: step.color }}
                >
                  {step.badge}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-[var(--heading)] tracking-tight group-hover:text-[var(--hover-text)] transition-colors">
                  {step.title}
                </h3>
              </div>

              {/* Right Segment: Explanatory Context */}
              <div className="md:col-span-8">
                <p className="text-sm md:text-base text-[var(--subtitle)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>

        {/* Micro Summary Footer Action */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--card-border)] bg-[var(--glass)] font-mono text-xs text-[var(--muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)] " />
            New contributors are welcome.
          </div>
        </m.div>

      </div>
    </section>
  );
}