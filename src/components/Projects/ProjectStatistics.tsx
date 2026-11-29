"use client";

import { m, Variants } from "motion/react";

interface ProjectStatisticsProps {
  projectCount: number;
  repoCount: number;
  contributorCount: number;
}

export default function ProjectStatistics({ 
  projectCount = 1, 
  repoCount = 1, 
  contributorCount = 0 
}: ProjectStatisticsProps) {
  
  // Cascading block animation settings
  const containerVariants:Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants:Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 16,
      },
    },
  };

  const metrics = [
    {
      label: "Projects",
      value: projectCount,
      description: "Projects listed in our registry.",
      color: "var(--accent)",
      meta: "REGISTRY",
    },
    {
      label: "Repositories",
      value: repoCount,
      description: "Public repositories on GitHub.",
      color: "var(--info)",
      meta: "GITHUB",
    },
    {
      label: "Contributors",
      value: contributorCount,
      description: contributorCount === 0 
        ? "Be the very first to leave a mark on our repositories." 
        : "People who have committed to our repositories.",
      color: "var(--logo)",
      meta: "COMMITTERS",
      highlight: contributorCount === 0, // Pulse callout if still empty
    },
  ];

  return (
    <section data-fx="flip" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  overflow-hidden text-[var(--text)]">
      
      {/* Absolute Minimal Center Point Shadow Aura */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] rounded-full filter blur-[120px] opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, var(--primary) 0%, transparent 100%)" }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header Block emphasizing Truth & Integrity */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <m.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[var(--success)] uppercase px-3 py-1 bg-[var(--glass)] border border-[var(--card-border)] rounded-full inline-block mb-4"
          >
            Live from GitHub
          </m.span>
          
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--heading)] mb-4"
          >
            Project Statistics
          </m.h2>
          
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base text-[var(--subtitle)] leading-relaxed"
          >
            These numbers come directly from GitHub.
          </m.p>
        </div>

        {/* Clean Metrics Row */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch mb-12"
        >
          {metrics.map((metric, idx) => (
            <m.div
              key={idx}
              variants={cardVariants}
              style={{ '--hover-border': metric.color } as React.CSSProperties}
              className="p-6 md:p-8 rounded-[var(--radius-md)] border border-[var(--card-border)] bg-[var(--gradient-surface)] shadow-[var(--shadow-sm)] backdrop-blur-sm relative overflow-hidden flex flex-col justify-between transition-all duration-[var(--transition-fast)] hover:border-[var(--hover-border)]"
            >
              {/* Dynamic status line highlight on hover */}
              <div 
                className="absolute top-0 left-0 w-full h-[2px] opacity-20"
                style={{ backgroundColor: metric.color }}
              />

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-xs tracking-wider text-[var(--disabled)] uppercase">
                    {metric.meta}
                  </span>
                  {metric.highlight && (
                    <span className="flex h-2 w-2 relative">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--logo)] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--logo)]" />
                    </span>
                  )}
                </div>

                <div className="font-mono text-5xl md:text-6xl font-bold tracking-tighter text-[var(--heading)] mb-2">
                  {metric.value}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[var(--heading)] mb-1 tracking-tight">
                  {metric.label}
                </h4>
                <p className="text-xs text-[var(--subtitle)] leading-normal">
                  {metric.description}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>

        {/* Steady Momentum Progress Subtext Banner */}
        <m.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="p-4 rounded-[var(--radius-sm)] border border-dashed border-[var(--border)] bg-[var(--glass)] text-center max-w-xl mx-auto flex items-center justify-center gap-3"
        >
          <span className="flex h-2 w-2 shrink-0 rounded-full bg-[var(--success)] " />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--heading)]">
            Still growing
          </span>
          <span className="text-xs text-[var(--subtitle)] border-l border-[var(--card-border)] pl-3">
            New projects appear here automatically.
          </span>
        </m.div>

      </div>
    </section>
  );
}