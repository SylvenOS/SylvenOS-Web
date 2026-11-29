"use client";

import { m, Variants } from "motion/react";

export default function OurVision() {
  // Animation configuration for smooth forward-looking entry effects
  const containerVariants:Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 16,
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants:Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section data-fx="iris" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  overflow-hidden text-[var(--text)]">
      
      {/* Deep North Star Glow Ring Layer */}
      <div 
        className="absolute -top-1/4 right-[10%] w-[600px] h-[600px] rounded-full filter blur-[150px] opacity-15 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, var(--info) 0%, var(--primary) 50%, transparent 100%)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          
          {/* Left Column: Vision Architectural Graphic (5 cols) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex items-center justify-center relative w-full min-h-[300px]">
            
            {/* Pulsing Target / Signal Rings Mapping the Horizon */}
            <div className="absolute w-[260px] h-[260px] md:w-[320px] md:h-[320px] border border-[var(--card-border)] rounded-full opacity-20 flex items-center justify-center">
              <div className="w-[80%] h-[80%] border border-dotted border-[var(--info)] rounded-full opacity-30 animate-[spin_80s_linear_infinite]" />
              <div className="w-[50%] h-[50%] border border-dashed border-[var(--logo)] rounded-full opacity-20 animate-[spin_40s_linear_infinite_reverse]" />
            </div>

            {/* Central Future Horizon Node Framework */}
            <m.div
              className="relative w-[220px] h-[220px] rounded-[var(--radius-lg)] bg-[var(--gradient-surface)] border border-[var(--card-border)] shadow-[var(--shadow-lg)] backdrop-blur-md flex items-center justify-center group transition-all duration-[var(--transition-normal)] hover:border-[var(--info)]"
            >
              {/* SVG Map pointing Up and Forward (Ecosystem Ascension) */}
              <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" className="w-3/4 h-3/4 text-[var(--info)]">
                {/* Constellation Paths / Horizon Matrix */}
                <m.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.5 }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  d="M15,80 L50,25 M85,80 L50,25 M50,80 L50,25 M25,50 L75,50"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  fill="none"
                />

                {/* Grounding Base Layer Nodes */}
                <circle cx="15" cy="80" r="4" fill="var(--primary)" />
                <circle cx="50" cy="80" r="4" fill="var(--primary)" />
                <circle cx="85" cy="80" r="4" fill="var(--primary)" />

                {/* Intermediate Connected Milestones */}
                <circle cx="25" cy="50" r="3" fill="var(--border)" />
                <circle cx="75" cy="50" r="3" fill="var(--border)" />

                {/* The Apex Destination Node (The Vision Cap) */}
                <g className="">
                  <circle cx="50" cy="25" r="6" fill="var(--logo)" style={{ filter: "drop-shadow(var(--glow-logo))" }} />
                  <circle cx="50" cy="25" r="14" stroke="var(--logo)" strokeWidth="0.75" fill="none" />
                </g>
              </svg>

              {/* Realtime Floating Coordinates Anchor */}
              <div className="absolute top-3 left-3 font-mono text-xs text-[var(--disabled)] tracking-widest">
                Since 2026
              </div>
            </m.div>
          </div>

          {/* Right Column: Narrative Content (7 cols) */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-center">
            
            <m.span
              variants={itemVariants}
              className="self-start text-xs font-mono font-bold tracking-widest text-[var(--success)] uppercase px-3 py-1 bg-[var(--glass)] border border-[var(--card-border)] rounded-full mb-6 shadow-[var(--shadow-sm)]"
            >
              Looking ahead
            </m.span>

            <m.h2
              variants={itemVariants}
              className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--heading)] mb-6"
            >
              Our Vision
            </m.h2>

            <m.p
              variants={itemVariants}
              className="text-xl md:text-3xl font-bold tracking-tight text-[var(--heading)] leading-tight mb-8"
            >
              To become one of the world&apos;s most respected open-source communities focused on{" "}
              <span className="text-[var(--accent)]">collaborative learning</span>,{" "}
              <span className="text-[var(--accent)]">practical engineering</span>, and{" "}
              <span className="text-[var(--success)]">accessible education</span>.
            </m.p>

            <div className="h-[1px] w-full bg-gradient-to-r from-[var(--card-border)] to-transparent mb-8" />

            {/* Strategic Pillars Supporting the Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <m.div variants={itemVariants} className="flex gap-3 items-start">
                <svg aria-hidden="true" focusable="false" className="w-5 h-5 text-[var(--info)] mt-0.5 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <div>
                  <h4 className="text-sm font-bold text-[var(--heading)] mb-1">Respected worldwide</h4>
                  <p className="text-xs text-[var(--subtitle)] leading-relaxed">Known for clear code standards and good documentation.</p>
                </div>
              </m.div>

              <m.div variants={itemVariants} className="flex gap-3 items-start">
                <svg aria-hidden="true" focusable="false" className="w-5 h-5 text-[var(--success)] mt-0.5 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <div>
                  <h4 className="text-sm font-bold text-[var(--heading)] mb-1">Open to anyone</h4>
                  <p className="text-xs text-[var(--subtitle)] leading-relaxed">Any developer, anywhere, can go from first script to leading a release.</p>
                </div>
              </m.div>
            </div>

          </div>

        </m.div>
      </div>
    </section>
  );
}