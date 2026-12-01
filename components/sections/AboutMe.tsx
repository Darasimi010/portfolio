"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { UserStar } from "lucide-react";

type Principle = {
  number: string;
  title: string;
  summary: string;
  description: string;
  proof: string;
};

const principles: Principle[] = [
  {
    number: "01",
    title: "Understand before changing",
    summary: "Trace the cause, not just the symptom.",
    description:
      "I trace event flows and inspect state changes before choosing a fix. I want to solve the cause, not cover the symptom with another workaround.",
    proof:
      "At Braandly, I traced a filter-tray bug to the interaction between its outside-click listener and trigger element.",
  },
  {
    number: "02",
    title: "Respect system boundaries",
    summary: "Keep sensitive work on the right side of the boundary.",
    description:
      "The browser is not a trusted environment. I think carefully about what belongs in the browser and what should stay on the server, especially around credentials, sensitive data and API integrations.",
    proof:
      "At Holford Homes, I used Next.js route handlers to keep upstream API credentials server-side and handle booking-time normalization.",
  },
  {
    number: "03",
    title: "Make interfaces responsive, but truthful",
    summary: "Make fast interactions reliable, even when they fail.",
    description:
      "An interface should feel immediate without pretending an operation succeeded. Clear failure states and reliable recovery are part of a good experience.",
    proof:
      "At Braandly, I coordinated optimistic task-priority updates across three TanStack Query cache scopes, with rollback when a mutation failed.",
  },
  {
    number: "04",
    title: "Work with the source of truth",
    summary: "Keep the interface aligned with authoritative data.",
    description:
      "I pay attention to API contracts, authoritative server state, authentication boundaries, and how changes should propagate through an application so the interface reflects what the system actually knows.",
    proof:
      "At CycleLink, I worked on reducing unsafe reliance on browser storage. I aligned pickup and onboarding flows with backend state and separated public onboarding from protected user journeys.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ActivePrinciple({
  principle,
  reduceMotion,
}: {
  principle: Principle;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      key={principle.number}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, ease }}
      className="flex h-full flex-col"
    >
      <div className="mb-8 flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-300/75">
          ENGINEERING PRINCIPLE
        </span>
        <span className="font-mono text-xs tabular-nums text-white/45">
          {principle.number} <span className="px-1 text-white/20">/</span> 04
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <p className="mb-4 font-mono text-5xl font-medium tracking-[-0.07em] text-emerald-300/20 sm:text-6xl">
          {principle.number}
        </p>
        <h4 className="max-w-md text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
          {principle.title}
        </h4>
        <p className="mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
          {principle.description}
        </p>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-emerald-300/75">
          IN PRACTICE
        </p>
        <p className="max-w-lg border-l border-emerald-400/60 pl-4 text-sm leading-6 text-emerald-50/75">
          {principle.proof}
        </p>
      </div>
    </motion.div>
  );
}

export default function AboutMe() {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const activePrinciple = principles[activeIndex];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-clip border-t border-slate-200/80 bg-slate-50/50 py-24 dark:border-slate-800/80 dark:bg-[#090d16]/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-400/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-500/[0.035] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section introduction */}
        <Reveal className="mb-12 max-w-3xl sm:mb-16">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-emerald-700 dark:text-emerald-400">
            <span className="h-px w-7 bg-emerald-500" /> ABOUT ME
          </p>
          <h2
            id="about-heading"
            className="text-4xl font-semibold tracking-[-0.045em] text-zinc-950 dark:text-white sm:text-5xl"
          >
            A good interface is only the{" "}
            <span className="text-zinc-400 dark:text-zinc-500">beginning.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            I started out focused on making designs work in the browser.
            Building real products taught me to care just as much about the
            systems, decisions and edge cases that make a product dependable.
          </p>
        </Reveal>

        {/* Personal story */}
        <Reveal delay={0.04}>
          <article className="rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-950/[0.025] dark:border-slate-800 dark:bg-slate-900/80 sm:p-9">
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <UserStar className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
                  THE STORY
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                  My path into software engineering
                </h3>
              </div>
            </div>

            <div className="grid gap-x-12 gap-y-5 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-[15px] sm:leading-8 lg:grid-cols-2">
              <div className="space-y-5">
                <p>
                  I used to think frontend development was mainly about taking a
                  design from Figma and recreating it with React, CSS and a
                  little logic. The designer defined the experience; my job was
                  to make the browser match it.
                </p>
                <p>
                  Working on real products changed that. A design shows what
                  should happen, but engineering has to make it work when the
                  network is slow, an API responds unexpectedly, a user
                  refreshes mid-task, or data changes in one part of an
                  application but not another.
                </p>
              </div>
              <div className="space-y-5">
                <p>
                  Those situations drew me toward the systems beneath the
                  interface: state, APIs, data integrity, failure handling and
                  the boundary between client and server. I enjoy collaborating
                  with designers on the intended experience and with backend
                  engineers on contracts, data structures and edge cases.
                </p>
                <p>
                  My background is in Electronic and Electrical Engineering.
                  Today, I work primarily with TypeScript, React and Next.js,
                  while exploring Go, PostgreSQL and backend engineering. At
                  heart, I enjoy solving problems in any domain, understanding
                  how things fit together and building solutions people can
                  depend on.
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Sticky engineering principles */}
        <div className="mt-24 sm:mt-28">
          <Reveal className="mb-10 max-w-2xl lg:mb-12">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              <span className="h-px w-7 bg-emerald-500" /> PRINCIPLES
            </p>
            <h3 className="text-3xl font-semibold tracking-[-0.04em] text-zinc-950 dark:text-white sm:text-4xl">
              How I approach my{" "}
              <span className="text-zinc-400 dark:text-zinc-500">work.</span>
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              Four principles I return to when building, debugging and improving
              products.
            </p>
          </Reveal>

          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Desktop: pinned panel whose content changes as the steps pass */}
            <div className="hidden lg:block lg:sticky lg:top-24 lg:h-[min(68vh,40rem)] lg:min-h-[30rem]">
              <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-emerald-900/30 bg-[#0d1711] p-7 text-white shadow-xl shadow-slate-950/[0.08] xl:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(120,220,145,0.16),transparent_48%)]"
                />
                <div className="relative h-full">
                  <AnimatePresence mode="wait" initial={false}>
                    <ActivePrinciple
                      key={activePrinciple.number}
                      principle={activePrinciple}
                      reduceMotion={reduceMotion}
                    />
                  </AnimatePresence>

                  <div
                    className="mt-7 flex gap-2"
                    aria-label="Principle progress"
                  >
                    {principles.map((principle, index) => (
                      <span
                        key={principle.number}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          index <= activeIndex
                            ? "bg-emerald-400"
                            : "bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] font-medium tracking-[0.12em] text-white/35">
                    SCROLL TO EXPLORE
                  </p>
                </div>
              </div>
            </div>

            {/* Scroll track: activates the pinned panel on desktop */}
            <div className="space-y-4 lg:space-y-0">
              {principles.map((principle, index) => (
                <motion.article
                  key={principle.number}
                  onViewportEnter={() => setActiveIndex(index)}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    ease,
                  }}
                  className={`relative flex flex-col justify-center rounded-[1.5rem] border p-6 transition-colors duration-300 sm:p-7 lg:min-h-[68vh] lg:rounded-none lg:border-0 lg:border-b lg:border-slate-200/80 lg:px-0 lg:py-12 lg:dark:border-slate-800 ${
                    activeIndex === index
                      ? "border-emerald-300/70 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/15"
                      : "border-slate-200/90 bg-white/70 dark:border-slate-800 dark:bg-slate-900/50"
                  }`}
                >
                  <div className="flex items-start gap-4 lg:gap-5">
                    <span
                      className={`pt-1 font-mono text-sm tabular-nums ${
                        activeIndex === index
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {principle.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white sm:text-xl">
                          {principle.title}
                        </h4>
                        <span
                          aria-hidden="true"
                          className={`hidden h-2 w-2 shrink-0 rounded-full transition-colors lg:block ${
                            activeIndex === index
                              ? "bg-emerald-500"
                              : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        />
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {principle.summary}
                      </p>

                      {/* Mobile/tablet: show the complete content inline. */}
                      <div className="mt-5 space-y-4 lg:hidden">
                        <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                          {principle.description}
                        </p>
                        <p className="border-l border-emerald-500/60 pl-3 text-xs leading-6 text-slate-500 dark:text-slate-400">
                          {principle.proof}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
