"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowUpRight, CheckCircle2, Copy, Mail, Send, X } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { SITE, SOCIAL_LINKS } from "@/lib/site";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormStatus = "idle" | "sending" | "success" | "error";
type CopyStatus = "idle" | "copied" | "failed";

const FIELD_CLASS =
  "w-full rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-white dark:placeholder:text-slate-500 dark:hover:border-slate-600 dark:focus:border-emerald-400 dark:focus:bg-slate-800";

const FOCUS_CLASS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950";

const INITIAL_FORM: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormValues>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (statusTimer.current) clearTimeout(statusTimer.current);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleFieldChange = (
    field: keyof ContactFormValues,
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => updateField(field, event.currentTarget.value);

  const showFeedback = (
    nextStatus: Exclude<FormStatus, "idle" | "sending">,
    message: string,
  ) => {
    if (statusTimer.current) clearTimeout(statusTimer.current);
    setStatus(nextStatus);
    setFeedback(message);
    statusTimer.current = setTimeout(() => {
      setStatus("idle");
      setFeedback("");
      statusTimer.current = null;
    }, 6500);
  };

  const handleCopyEmail = async () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);

    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(SITE.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    copyTimer.current = setTimeout(() => {
      setCopyStatus("idle");
      copyTimer.current = null;
    }, 2500);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim() || "Portfolio enquiry";
    const message = formData.message.trim();

    if (!name || !email || message.length < 10) {
      showFeedback(
        "error",
        "Please enter your name, a valid email address, and a message of at least 10 characters.",
      );
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      showFeedback(
        "error",
        "The contact form is not configured right now. Please email me directly using the address on this page.",
      );
      return;
    }

    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = null;
    setStatus("sending");
    setFeedback("");

    try {
      const sentAt = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Lagos",
        timeZoneName: "short",
      }).format(new Date());

      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
          time: sentAt,
        },
        { publicKey },
      );

      setFormData(INITIAL_FORM);
      showFeedback(
        "success",
        "Your message has been sent successfully. I will be in touch soon.",
      );
    } catch {
      showFeedback(
        "error",
        "Your message could not be sent. Please try again or contact me directly by email.",
      );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative isolate overflow-hidden border-t border-slate-200/80 bg-slate-50/50 py-24 dark:border-slate-800/80 dark:bg-[#090d16]/50"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-44 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-400/[0.07] blur-3xl dark:bg-emerald-500/[0.06]"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-5" amount={0.2}>
              <div>
                <SectionEyebrow>GET IN TOUCH</SectionEyebrow>
                <h2
                  id="contact-heading"
                  className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
                >
                  Interested in working together?
                </h2>
              </div>

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                I am open to software engineering opportunities,
                frontend-focused roles, contract projects, and teams looking for
                someone who can take ownership of reliable product features and
                work through difficult engineering problems.
              </p>

              <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                  Direct email
                </p>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-slate-700/70 dark:bg-slate-800/60">
                  <div className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                    <Mail
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${SITE.email}`}
                      className={`truncate transition-colors hover:text-emerald-700 dark:hover:text-emerald-400 ${FOCUS_CLASS}`}
                    >
                      {SITE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:border-emerald-800 dark:hover:text-emerald-300 ${FOCUS_CLASS}`}
                    aria-label={
                      copyStatus === "copied"
                        ? "Email address copied"
                        : "Copy email address"
                    }
                  >
                    {copyStatus === "copied" ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : copyStatus === "failed" ? (
                      <>
                        <X className="h-3.5 w-3.5" />
                        <span>Unavailable</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="sr-only" aria-live="polite">
                  {copyStatus === "copied"
                    ? "Email address copied to clipboard."
                    : copyStatus === "failed"
                      ? "Clipboard access is unavailable."
                      : ""}
                </p>

                <div className="flex items-center gap-3 pt-2">
                  {SOCIAL_LINKS.map(({ label, href }) => {
                    const Icon = label === "GitHub" ? Github : Linkedin;
                    return (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} profile (opens in a new tab)`}
                        className={`group flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100/80 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-900 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300 ${FOCUS_CLASS}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{label}</span>
                        <ArrowUpRight
                          className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08} amount={0.2}>
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                <h3 className="mb-2 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Send a message
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Fill out the details below and your message will be sent
                  directly to my inbox.
                </p>

                <form
                  onSubmit={handleSubmit}
                  aria-busy={status === "sending"}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your name <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={100}
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(event) => handleFieldChange("name", event)}
                        className={`${FIELD_CLASS} ${FOCUS_CLASS}`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your email <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={(event) => handleFieldChange("email", event)}
                        className={`${FIELD_CLASS} ${FOCUS_CLASS}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={150}
                      placeholder="Software engineering opportunity / Project collaboration"
                      value={formData.subject}
                      onChange={(event) => handleFieldChange("subject", event)}
                      className={`${FIELD_CLASS} ${FOCUS_CLASS}`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Message <span className="text-emerald-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={6000}
                      rows={5}
                      placeholder="Tell me about your team, product, or what you are looking to build..."
                      value={formData.message}
                      onChange={(event) => handleFieldChange("message", event)}
                      className={`${FIELD_CLASS} resize-y ${FOCUS_CLASS}`}
                    />
                  </div>

                  <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg hover:shadow-emerald-900/10 active:translate-y-0 disabled:cursor-wait disabled:opacity-60 sm:w-auto dark:bg-emerald-600 dark:hover:bg-emerald-500 ${FOCUS_CLASS}`}
                    >
                      {status === "sending" ? (
                        <>
                          <span
                            className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white"
                            aria-hidden="true"
                          />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      I usually respond by email.
                    </p>
                  </div>

                  {status === "success" && (
                    <motion.div
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-300"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feedback}</span>
                    </motion.div>
                  )}

                  {status === "error" && (
                    <motion.div
                      role="alert"
                      aria-live="assertive"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-300"
                    >
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {feedback} You can also write to{" "}
                        <a
                          href={`mailto:${SITE.email}`}
                          className="font-semibold underline underline-offset-2"
                        >
                          {SITE.email}
                        </a>
                        .
                      </span>
                    </motion.div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
