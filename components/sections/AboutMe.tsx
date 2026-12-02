"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Database,
  Layers3,
  Server,
} from "lucide-react";

type Principle = {
  number: string;
  title: string;
  summary: string;
  proof: string;
  context: string;
};

const principles: Principle[] = [
  {
    number: "01",
    title: "Understand before changing",
    summary:
      "I trace event flows and inspect state changes before choosing a fix. I want to solve the cause, not cover the symptom with another workaround.",
    context: "BRAANDLY",
    proof:
      "Traced a filter-tray bug to the interaction between its outside-click listener and trigger element, rather than masking it with an arbitrary delay.",
  },
  {
    number: "02",
    title: "Respect system boundaries",
    summary:
      "I think carefully about what belongs in the browser and what should stay on the server, especially when handling credentials, sensitive data and API integrations.",
    context: "HOLFORD HOMES",
    proof:
      "Used Next.js route handlers to keep upstream API credentials server-side and normalize booking times across browser-local and UTC representations.",
  },
  {
    number: "03",
    title: "Make interfaces responsive, but truthful",
    summary:
      "An interface should feel immediate without pretending an operation succeeded. Clear failure states and reliable recovery are part of a good experience.",
    context: "BRAANDLY",
    proof:
      "Coordinated optimistic task-priority updates across three TanStack Query cache scopes, with rollback when a mutation failed.",
  },
  {
    number: "04",
    title: "Work with the source of truth",
    summary:
      "I pay attention to API contracts, authoritative server state and authentication boundaries so the interface reflects what the system actually knows.",
    context: "CYCLELINK",
    proof:
      "Helped build a substantial part of the original locally persisted MVP, then worked on moving pickup and onboarding workflows toward backend-driven state.",
  },
];

const coreStack = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "TanStack Query",
  "Zustand",
  "REST APIs",
  "OpenAPI",
];

const exploringStack = [
  "Go",
  "PostgreSQL",
  "Backend engineering",
  "Systems engineering",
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

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-emerald-700 dark:text-emerald-400">
      <span aria-hidden="true" className="h-px w-7 bg-emerald-500" />
      {children}
    </p>
  );
}

function PrincipleCard({
  principle,
  index,
}: {
  principle: Principle;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : (index % 2) * 0.08,
        ease,
      }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-950/[0.025] transition-colors duration-300 hover:border-emerald-300/80 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-emerald-900/80 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-emerald-500 transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="mb-6 flex items-center justify-between">
        <span className="font-mono text-xs tabular-nums text-emerald-700 dark:text-emerald-400">
          {principle.number}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/50 transition-all duration-300 group-hover:scale-150 group-hover:bg-emerald-400" />
      </div>

      <h4 className="max-w-sm text-xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 dark:text-white sm:text-[1.35rem]">
        {principle.title}
      </h4>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">
        {principle.summary}
      </p>

      <div className="mt-7 border-t border-slate-100 pt-5 dark:border-slate-800">
        <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          {principle.context} · IN PRACTICE
        </p>
        <p className="text-xs leading-6 text-slate-500 dark:text-slate-400 sm:text-[13px]">
          {principle.proof}
        </p>
      </div>
    </motion.article>
  );
}

export default function AboutMe() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden border-t border-slate-200/80 bg-slate-50/50 py-24 dark:border-slate-800/80 dark:bg-[#090d16]/50"
    >
      {/* Quiet ambient colour, shared with the rest of the portfolio. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-400/[0.07] blur-3xl dark:bg-emerald-400/[0.045]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-500/[0.045] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section introduction */}
        <Reveal className="mb-12 max-w-4xl sm:mb-16">
          <SectionEyebrow>ABOUT ME</SectionEyebrow>
          <h2
            id="about-heading"
            className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-slate-950 dark:text-white sm:text-5xl lg:text-[3.8rem]"
          >
            I care about the interface — and{" "}
            <span className="text-emerald-700 dark:text-emerald-400">
              what makes it work.
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg sm:leading-8">
            I&apos;m a software engineer who enjoys connecting thoughtful user
            experiences to the systems underneath them: application state, APIs,
            data integrity and the decisions that make software dependable.
          </p>
        </Reveal>

        {/* Personal story and engineering profile */}
        <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7" delay={0.04}>
            <article className="h-full rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-950/[0.025] dark:border-slate-800 dark:bg-slate-900/80 sm:p-8 lg:p-9">
              <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                  <SectionEyebrow>MY PATH</SectionEyebrow>
                  <h3 className="text-xl font-semibold tracking-[-0.035em] text-slate-950 dark:text-white sm:text-2xl">
                    From implementing screens to understanding systems.
                  </h3>
                </div>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/45 dark:text-emerald-300 sm:flex">
                  <Layers3 className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-5 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-[15px] sm:leading-8">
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
                  while expanding my understanding of software beyond the
                  browser. I enjoy solving problems in any domain, understanding
                  how things fit together and building solutions people can
                  depend on.
                </p>
              </div>

              <div className="mt-8 border-l-2 border-emerald-500 pl-4 sm:pl-5">
                <p className="text-sm font-medium italic leading-7 text-slate-800 dark:text-slate-200 sm:text-[15px]">
                  “The best interfaces make complexity feel simple. That
                  simplicity is the result of thoughtful engineering behind
                  every interaction.”
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <aside className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-emerald-900/30 bg-[#0d1711] p-6 text-white shadow-xl shadow-slate-950/[0.08] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(120,220,145,0.17),transparent_52%)]"
              />
              <div className="relative flex h-full flex-col">
                <p className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-emerald-300">
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-emerald-400"
                  />
                  HOW I SEE THE WORK
                </p>
                <h3 className="max-w-sm text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                  The experience is connected to everything behind it.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/65">
                  I think beyond individual components and consider how the
                  interface, backend and data work together as one product.
                </p>

                <div
                  className="my-8 grid grid-cols-3 gap-2"
                  aria-label="How an application fits together"
                >
                  <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
                    <Braces
                      className="mb-3 h-4 w-4 text-emerald-300"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-white">
                      Interface
                    </p>
                    <p className="mt-1 text-[10px] text-white/45">
                      User experience
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
                    <Server
                      className="mb-3 h-4 w-4 text-emerald-300"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-white">Services</p>
                    <p className="mt-1 text-[10px] text-white/45">
                      APIs & logic
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
                    <Database
                      className="mb-3 h-4 w-4 text-emerald-300"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-white">Data</p>
                    <p className="mt-1 text-[10px] text-white/45">
                      State & integrity
                    </p>
                  </div>
                </div>

                <div className="mt-auto space-y-6">
                  <div>
                    <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-emerald-300/80">
                      CURRENT TOOLKIT
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {coreStack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[11px] font-medium text-white/75"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-white/10 pt-5">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-emerald-300/80">
                      CURRENTLY EXPLORING
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exploringStack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[11px] font-medium text-emerald-100/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Engineering principles */}
        <div className="mt-24 sm:mt-28">
          <Reveal className="mb-9 max-w-3xl sm:mb-11">
            <SectionEyebrow>HOW I WORK</SectionEyebrow>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-3xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-4xl">
                  Principles that shape my engineering.
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                  The habits I bring to building, debugging and improving
                  products — grounded in problems I&apos;ve worked through with
                  real teams.
                </p>
              </div>
              <span className="hidden shrink-0 items-center gap-2 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500 sm:inline-flex">
                04 PRINCIPLES{" "}
                <ArrowDownRight
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {principles.map((principle, index) => (
              <PrincipleCard
                key={principle.number}
                principle={principle}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Closing thought */}
        <Reveal className="mt-6" delay={0.08}>
          <div className="flex flex-col gap-4 rounded-[1.5rem] border border-slate-200/90 bg-white/75 p-6 dark:border-slate-800 dark:bg-slate-900/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
                WHAT DRIVES ME
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-[15px]">
                Curiosity, difficult problems, understanding how things work,
                and the satisfaction of turning an idea into something useful.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Let&apos;s connect{" "}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
