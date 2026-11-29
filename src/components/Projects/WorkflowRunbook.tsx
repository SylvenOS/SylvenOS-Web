"use client";

import { useRef, useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Terminal } from "lucide-react";

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  command?: string;
  details?: string[];
  link?: { label: string; href: string };
}

export interface WorkflowPhase {
  name: string;
  steps: WorkflowStep[];
}

const two = (n: number) => String(n).padStart(2, "0");

/**
 * The contribution steps as a walkthrough: grouped steps on the left (a swipeable
 * strip on phones), the current step on the right with its command and next move.
 */
export default function WorkflowRunbook({ phases }: { phases: WorkflowPhase[] }) {
  const steps = phases.flatMap((phase) => phase.steps.map((step) => ({ ...step, phase: phase.name })));
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const step = steps[active];
  const next = steps[active + 1];

  const go = (index: number) => {
    const target = Math.max(0, Math.min(steps.length - 1, index));
    setActive(target);
    setCopied(false);
    // keep the chosen chip in view on phones, without scrolling the page
    const row = strip.current;
    const chip = row?.querySelectorAll<HTMLElement>("button")[target];
    if (row && chip) row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy command:", error);
    }
  };

  const arrowKeys = (event: React.KeyboardEvent) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    go(active + move);
    event.currentTarget.querySelectorAll("button")[Math.max(0, Math.min(steps.length - 1, active + move))]?.focus();
  };

  return (
    <div className="mb-24 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-10">
      {/* Phones and tablets: a strip of steps */}
      <div
        ref={strip}
        role="group"
        aria-label="Contribution steps"
        onKeyDown={arrowKeys}
        className="relative flex snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {steps.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => go(index)}
            aria-current={index === active ? "step" : undefined}
            className={`flex min-h-11 shrink-0 snap-center items-center gap-2 rounded-full border px-4 text-sm whitespace-nowrap transition-colors ${
              index === active
                ? "border-[var(--primary)] bg-[var(--btn-primary-bg)] font-semibold text-white"
                : "border-[var(--card-border)] bg-[var(--glass)] text-[var(--subtitle)]"
            }`}
          >
            <span className="font-mono text-xs">{two(index + 1)}</span>
            {item.title}
          </button>
        ))}
      </div>

      {/* Desktop: grouped steps on a connected rail, all visible without scrolling */}
      <div role="group" aria-label="Contribution steps" onKeyDown={arrowKeys} className="hidden lg:block">
        {phases.map((phase) => (
          <div key={phase.name} className="mb-4 last:mb-0">
            <p className="mb-1 pl-1 font-mono text-xs font-bold uppercase tracking-widest text-[var(--disabled)]">
              {phase.name}
            </p>
            {phase.steps.map((item) => {
              const index = steps.findIndex((s) => s.id === item.id);
              const current = index === active;
              const done = index < active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(index)}
                  aria-current={current ? "step" : undefined}
                  className={`group relative flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-1 py-1.5 text-left transition-colors ${
                    current ? "bg-[var(--active-bg)]" : "hover:bg-[var(--hover-bg)]"
                  }`}
                >
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[1.1rem] top-[2.1rem] h-3 w-px ${done ? "bg-[var(--primary)]" : "bg-[var(--card-border)]"}`}
                    />
                  )}
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors ${
                      current
                        ? "border-[var(--primary)] bg-[var(--btn-primary-bg)] text-white"
                        : done
                          ? "border-[var(--primary)] text-[var(--accent)]"
                          : "border-[var(--card-border)] text-[var(--disabled)]"
                    }`}
                  >
                    {done ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : index + 1}
                  </span>
                  <span
                    className={`text-sm ${current ? "font-semibold text-[var(--heading)]" : "text-[var(--subtitle)] group-hover:text-[var(--heading)]"}`}
                  >
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Current step */}
      <div className="flex min-h-[28rem] flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--card-border)] bg-[var(--card-bg)] shadow-[var(--shadow-md)]">
        <div aria-hidden="true" className="h-1 bg-[var(--card-border)]">
          <div
            className="h-full bg-[var(--primary)] transition-[width] duration-500 ease-out"
            style={{ width: `${((active + 1) / steps.length) * 100}%` }}
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-[var(--card-border)] bg-[var(--glass)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              {step.phase}
            </span>
            <span aria-live="polite" className="font-mono text-xs text-[var(--disabled)]">
              Step {active + 1} of {steps.length}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={step.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-[var(--heading)] sm:text-3xl">{step.title}</h3>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--subtitle)] sm:text-base">{step.description}</p>

              {step.details && (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-[var(--subtitle)]">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              )}

              {step.command && (
                <div className="mt-5 overflow-hidden rounded-[var(--radius-sm)] border border-zinc-800 bg-zinc-950">
                  <div className="flex items-center justify-between border-b border-zinc-800 py-1 pl-4 pr-1">
                    <span className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                      <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                      Terminal
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(step.command!)}
                      className={`flex min-h-9 items-center gap-1.5 rounded px-3 font-mono text-xs font-bold transition-colors hover:bg-zinc-800 ${
                        copied ? "text-green-400" : "text-zinc-300"
                      }`}
                    >
                      {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-zinc-200 sm:text-sm">
                    {step.command.split("\n").map((line, i) => (
                      <span key={i} className="block">
                        <span aria-hidden="true" className="mr-3 select-none text-zinc-600">
                          {line.startsWith("#") ? " " : "$"}
                        </span>
                        <span className={line.startsWith("#") ? "text-zinc-500" : undefined}>{line}</span>
                      </span>
                    ))}
                  </pre>
                </div>
              )}

              {step.link && (
                <a
                  href={step.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--hover-border)] px-4 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--hover-bg)]"
                >
                  {step.link.label}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </m.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--card-border)] pt-5">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--card-border)] px-4 text-sm font-semibold text-[var(--subtitle)] transition-colors hover:bg-[var(--hover-bg)] disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back
            </button>
            <button
              type="button"
              onClick={() => go(next ? active + 1 : 0)}
              className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--btn-primary-bg)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--btn-primary-hover)] sm:px-5"
            >
              <span className="truncate">{next ? `Next: ${next.title}` : "Start over"}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
