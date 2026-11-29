"use client";

import { m, Variants } from "motion/react";

export default function SylvenPhilosophy() {
  // Line drawing and item sequential cascade configurations
  const pipelineVariants:Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const stepVariants:Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  };

  const trackVariants:Variants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { duration: 1.8, ease: "easeInOut" },
    },
  };

  const loopSteps = [
    {
      phase: "01",
      title: "Learn",
      action: "Understand concepts.",
      desc: "Understand how something works before you write code.",
      color: "var(--info)",
    },
    {
      phase: "02",
      title: "Build",
      action: "Apply them to real software.",
      desc: "Add real code to shared repositories and turn theory into skill.",
      color: "var(--accent)",
    },
    {
      phase: "03",
      title: "Educate",
      action: "Write documentation. Teach others.",
      desc: "Write down what you learn, review others' work and help newcomers.",
      color: "var(--logo)",
    },
    {
      phase: "04",
      title: "Improve",
      action: "Receive feedback.",
      desc: "Learn from tests, automated checks and honest code review.",
      color: "var(--warning)",
    },
    {
      phase: "05",
      title: "Grow",
      action: "Become better engineers.",
      desc: "Move from learner to someone who can design whole systems.",
      color: "var(--success)",
    },
  ];

  return (
    <section data-fx="zoom" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  overflow-hidden text-[var(--text)]">
      {/* Background Microstructure Grid Matrix */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--card-border)_1px,transparent_1px)] bg-[size:100%_5rem] opacity-[0.02] pointer-events-none" />

      {/* Cyclic Radial Glow Node Overlay */}
      <div 
        className="absolute bottom-1/4 left-10 w-[600px] h-[500px] rounded-full filter blur-[150px] opacity-[0.08] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, var(--success) 0%, transparent 80%)" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Core Philosophical Framing Header */}
        <div className="mb-24 text-left max-w-2xl">
          <m.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[var(--info)] uppercase px-3 py-1 bg-[var(--glass)] border border-[var(--card-border)] rounded-full inline-block mb-4"
          >
            How we learn
          </m.span>
          
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--heading)] mb-6"
          >
            The Sylven Philosophy
          </m.h2>
          
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-[var(--subtitle)] leading-relaxed"
          >
            We learn in a cycle, so what one person learns gets passed on to the next.
          </m.p>
        </div>

        {/* The Continuous Closed Loop Pipeline */}
        <m.div
          variants={pipelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative pl-8 md:pl-16 space-y-12"
        >
          {/* Vertical Connecting Structural Flowline */}
          <div className="absolute left-[15px] md:left-[31px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[var(--info)] via-[var(--logo)] to-[var(--success)] opacity-20 origin-top">
            <m.div variants={trackVariants} className="w-full h-full bg-inherit" />
          </div>

          {/* Sequential Pipeline Steps */}
          {loopSteps.map((step, idx) => (
            <m.div
              key={idx}
              variants={stepVariants}
              className="relative group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 p-6 rounded-[var(--radius-md)] border border-transparent hover:border-[var(--card-border)] hover:bg-[var(--card-bg)] backdrop-blur-sm transition-all duration-[var(--transition-fast)]"
            >
              {/* Chronological State Indicator Ring */}
              <div className="absolute -left-[31px] md:-left-[47px] top-8 z-20 flex items-center justify-center">
                <div 
                  className="w-8 h-8 rounded-full bg-[var(--bg)] border-2 transition-transform duration-[var(--transition-fast)] group-hover:scale-110 flex items-center justify-center font-mono text-xs font-bold"
                  style={{ borderColor: step.color, color: step.color, boxShadow: `0 0 10px ${step.color}20` }}
                >
                  {step.phase}
                </div>
              </div>

              {/* Step Identification Typography */}
              <div className="md:w-1/4 shrink-0">
                <h3 
                  className="text-2xl font-bold tracking-tight transition-colors duration-[var(--transition-fast)] mb-1"
                  style={{ color: step.title === "Grow" ? "var(--success)" : "var(--heading)" }}
                >
                  {step.title}
                </h3>
                <span className="text-xs font-mono font-semibold tracking-wide text-[var(--muted)] block">
                  {step.action}
                </span>
              </div>

              {/* Informative Explanatory Body block */}
              <div className="md:w-3/4">
                <p className="text-sm md:text-base text-[var(--subtitle)] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>

        {/* Continuous Loop Return Action Indicator (Repeat Callout) */}
        <m.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: "spring" }}
          className="mt-16 ml-8 md:ml-16 p-6 rounded-[var(--radius-sm)] border border-dashed border-[var(--border)] bg-[var(--glass)] flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--card-border)] flex items-center justify-center text-[var(--success)] animate-[spin_12s_linear_infinite]">
              <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
            </div>
            <div>
              <h4 className="text-base font-bold text-[var(--heading)] tracking-tight">Then it starts again</h4>
              <p className="text-xs text-[var(--subtitle)]">Once you are comfortable, take on something harder.</p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--success)] bg-[var(--hover-bg)] px-3 py-1 rounded border border-[var(--card-border)] whitespace-nowrap">
            Back to learning
          </span>
        </m.div>

      </div>
    </section>
  );
}