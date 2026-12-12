"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLang, useT } from "@/lib/useLang";

const EMAIL = "pierre.peschard1@gmail.com";
const GITHUB_URL = "https://github.com/Pier-12";
const ease = [0.22, 1, 0.36, 1] as const;

type Status = "idle" | "sending" | "sent" | "error";

// L'année est lue uniquement dans le navigateur, jamais pendant le pré-rendu
function subscribeNothing() {
  return () => {};
}
const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => null;

export default function Contact() {
  const t = useT();
  const lang = useLang();
  const reduceMotion = useReducedMotion() ?? false;
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const year = useSyncExternalStore(
    subscribeNothing,
    getCurrentYear,
    getServerYear,
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        // Les messages du serveur sont en français : on les affiche seulement en français
        throw new Error(
          lang === "fr" && result.error ? result.error : t.contact.error,
        );
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t.contact.error);
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent";
  const labelClass =
    "mb-2 block font-mono text-xs uppercase tracking-wider text-white/50";

  return (
    <section id="contact" className="relative px-6 pb-28 pt-32 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent"
        >
          {t.contact.kicker}
        </motion.p>

        <ScrollRevealText text={t.contact.signal} reduceMotion={reduceMotion} />

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* Canaux directs */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-md text-white/70">{t.contact.lead}</p>

            <ul className="mt-10 space-y-4 font-mono text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-accent/60"
                >
                  <span>
                    <span className="block text-xs uppercase text-white/40">
                      {t.contact.email}
                    </span>
                    <span className="mt-1 block break-all text-white">
                      {EMAIL}
                    </span>
                  </span>
                  <span className="text-accent transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-accent/60"
                >
                  <span>
                    <span className="block text-xs uppercase text-white/40">
                      {t.contact.github}
                    </span>
                    <span className="mt-1 block text-white">
                      github.com/Pier-12
                    </span>
                  </span>
                  <span className="text-accent transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Formulaire */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="rounded-3xl border border-white/10 bg-[#0a0a14]/90 p-6 backdrop-blur-md sm:p-10"
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="flex min-h-95 flex-col items-start justify-center font-mono"
                  role="status"
                >
                  <p className="text-sm text-white/40">
                    {t.contact.sentPrompt}
                  </p>
                  <p className="mt-4 text-2xl text-green-400">
                    {t.contact.sentTitle}
                  </p>
                  <p className="mt-4 font-display text-white/70">
                    {t.contact.sentText}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full border border-white/20 px-5 py-2.5 font-display text-sm text-white transition-colors hover:bg-white/10"
                  >
                    {t.contact.again}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={false}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                  noValidate
                >
                  <p className="font-mono text-sm text-white/40">
                    <span className="text-accent">$</span>{" "}
                    {t.contact.formPrompt}
                  </p>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        {t.contact.name}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t.contact.namePh}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        {t.contact.mail}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={t.contact.mailPh}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      {t.contact.message}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={6}
                      placeholder={t.contact.messagePh}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Champ piège anti-spam, invisible pour les humains */}
                  <div className="hidden" aria-hidden="true">
                    <label>
                      {t.contact.honeypot}
                      <input
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </label>
                  </div>

                  {status === "error" && (
                    <p role="alert" className="font-mono text-sm text-red-300">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-full bg-accent px-6 py-3.5 font-medium text-black transition-all hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {status === "sending" ? t.contact.sending : t.contact.send}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <footer className="mt-32 flex flex-col gap-2 border-t border-white/10 pt-8 font-mono text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>© {year ?? 2026} Pierre Peschard</p>
          <p>{t.contact.footer}</p>
        </footer>
      </div>
    </section>
  );
}

// Texte qui s'allume mot par mot au scroll
function ScrollRevealText({
  text,
  reduceMotion,
}: {
  text: string;
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 50%"],
  });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="mt-6 flex max-w-5xl flex-wrap text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
    >
      {words.map((word, index) => {
        const start = index / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={`${word}-${index}`}
            progress={scrollYProgress}
            range={[start, end]}
            reduceMotion={reduceMotion}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  reduceMotion,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduceMotion: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span
      style={{ opacity: reduceMotion ? 1 : opacity }}
      className="mr-[0.25em] mt-2"
    >
      {children}
    </motion.span>
  );
}
