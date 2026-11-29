"use client";

import { m, Variants } from "motion/react";

export default function WhoWeAre() {
  // Graceful fade-in-up variants for staggered text and blocks
  const elementVariants:Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    }),
  };

  return (
    <section data-fx="turn" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  overflow-hidden text-[var(--text)]">
      
      {/* Soft Ambient Light Glow behind content */}
      <div 
        className="absolute bottom-0 right-1/4 w-[500px] h-[300px] rounded-full filter blur-[120px] opacity-10 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, var(--info) 0%, transparent 80%)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Core Identity & Statement */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <m.span
              custom={0}
              variants={elementVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="self-start text-xs font-mono font-bold tracking-widest text-[var(--accent)] uppercase px-3 py-1 bg-[var(--glass)] border border-[var(--card-border)] rounded-full mb-6"
            >
              About us
            </m.span>

            <m.h2
              custom={1}
              variants={elementVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--heading)] leading-tight mb-6"
            >
              Who We Are
            </m.h2>

            <m.p
              custom={2}
              variants={elementVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-lg md:text-xl text-[var(--body)] font-medium leading-relaxed mb-6 border-l-2 border-[var(--primary)] pl-6"
            >
              Sylven OS is an open-source organization dedicated to creating practical software while helping developers gain real engineering experience through collaboration.
            </m.p>

            <m.p
              custom={3}
              variants={elementVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-base text-[var(--subtitle)] leading-relaxed max-w-2xl"
            >
              We believe open source is not only about writing code—it is about sharing knowledge, mentoring others, documenting critical solutions, and engineering systems transparently to lift the next generation of builders.
            </m.p>
          </div>

          {/* Right Column: Key Cultural Metrics / Values */}
          <div className="lg:col-span-5 w-full flex flex-col gap-4">
            {[
              {
                title: "Practical Codebases",
                desc: "No toy exercises. We build tools people can actually deploy.",
                color: "var(--info)"
              },
              {
                title: "Radical Knowledge Sharing",
                desc: "Knowledge is shared through documentation and code review.",
                color: "var(--logo)"
              },
              {
                title: "Ecosystem Mentorship",
                desc: "Experienced and new engineers work side by side.",
                color: "var(--accent)"
              }
            ].map((value, idx) => (
              <m.div
                key={idx}
                custom={idx + 3}
                variants={elementVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ x: 6 }}
                style={{ '--hover-border': value.color } as React.CSSProperties}
                className="p-5 rounded-[var(--radius-md)] border border-[var(--card-border)] bg-[var(--gradient-surface)] shadow-[var(--shadow-sm)] backdrop-blur-sm transition-all duration-[var(--transition-fast)] flex gap-4 items-start hover:border-[var(--hover-border)]"
              >
                <div 
                  className="w-2 h-2 rounded-full mt-2 shrink-0" 
                  style={{ backgroundColor: value.color, boxShadow: `0 0 8px ${value.color}` }}
                />
                <div>
                  <h4 className="text-base font-bold text-[var(--heading)] mb-1 tracking-tight">{value.title}</h4>
                  <p className="text-xs md:text-sm text-[var(--subtitle)] leading-relaxed">{value.desc}</p>
                </div>
              </m.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}