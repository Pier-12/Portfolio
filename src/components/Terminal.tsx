"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { missions } from "@/data/missions";
import { trajectory } from "@/data/trajectory";
import { pick, type Lang } from "@/lib/lang";
import { dict, type Dict } from "@/data/dict";
import { useLang, useT } from "@/lib/useLang";
import { skillGroups } from "@/data/skills";
import { scrollToSection, setScrollLocked } from "@/lib/scroll";
import { OPEN_TERMINAL_EVENT, relaunchCountdown } from "@/lib/events";

const EMAIL = "pierre.peschard1@gmail.com";
const GITHUB_URL = "https://github.com/Pier-12";

// Chaque alias (français ou anglais) mène à l'identifiant de la section
const SECTION_ALIASES: Record<string, string> = {
  accueil: "accueil",
  lancement: "accueil",
  home: "accueil",
  launch: "accueil",
  competences: "competences",
  skills: "competences",
  constellations: "competences",
  projets: "projets",
  projects: "projets",
  missions: "projets",
  parcours: "parcours",
  journey: "parcours",
  trajectoire: "parcours",
  trajectory: "parcours",
  contact: "contact",
  transmission: "contact",
};

type Line = {
  id: number;
  kind: "input" | "output" | "welcome";
  content: ReactNode;
};

type Result = {
  output?: ReactNode;
  clear?: boolean;
  exit?: { delay: number; then?: () => void };
};

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function Accent({ children }: { children: ReactNode }) {
  return <span className="text-accent">{children}</span>;
}

function Prompt() {
  return (
    <span className="shrink-0 text-green-400">
      <span className="hidden sm:inline">pierre@mission-control:~$</span>
      <span className="sm:hidden">~$</span>
    </span>
  );
}

function Welcome({ t }: { t: Dict }) {
  return (
    <div className="mb-3">
      <p className="text-white">{t.terminal.welcome}</p>
      <p className="text-white/50">
        {t.terminal.welcomePre}
        <Accent>help</Accent>
        {t.terminal.welcomePost}
      </p>
    </div>
  );
}

function runCommand(
  raw: string,
  navigate: (path: string) => void,
  lang: Lang,
): Result {
  const t = dict[lang];
  const tt = t.terminal;
  const sections = tt.sections.join(", ");
  const input = raw.trim();
  if (!input) return {};

  const [rawName, ...args] = input.split(/\s+/);
  const name = normalize(rawName);
  const full = normalize(input);

  // --- Commandes cachées ---
  if (full === "sudo hire pierre") {
    return {
      output: (
        <p>
          <span className="text-green-400">{tt.hireOk}</span>
          {tt.hireRest}
        </p>
      ),
      exit: { delay: 1200, then: () => scrollToSection("contact") },
    };
  }
  if (name === "sudo") {
    return {
      output: <p className="text-red-300">{tt.sudoers}</p>,
    };
  }
  if (full.startsWith("rm -rf")) {
    return {
      output: <p className="text-red-300">{tt.rm}</p>,
    };
  }
  if (name === "coffee") {
    return { output: <p>{tt.coffee}</p> };
  }
  if (name === "launch") {
    return {
      output: <p>{tt.launch}</p>,
      exit: {
        delay: 700,
        then: () => {
          scrollToSection("accueil");
          relaunchCountdown();
        },
      },
    };
  }

  // --- Commandes publiques ---
  switch (name) {
    case "help":
      return {
        output: (
          <div>
            <p>{tt.helpTitle}</p>
            <ul className="mt-1">
              {tt.commands.map((command) => (
                <li key={command.name} className="flex gap-4">
                  <span className="w-36 shrink-0 text-accent">
                    {command.usage}
                  </span>
                  <span className="text-white/60">{command.description}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-white/40">{tt.helpTips}</p>
          </div>
        ),
      };

    case "whoami":
      return {
        output: (
          <div>
            <p className="text-white">Pierre Peschard</p>
            <p>{tt.whoamiStudy}</p>
            <p>{tt.whoamiRole}</p>
            <p>
              {tt.statusPre}
              <Accent>{tt.statusAccent}</Accent>
              {tt.statusPost}
            </p>
          </div>
        ),
      };

    case "skills":
      return {
        output: (
          <div>
            {skillGroups.map((group) => (
              <p key={group.name.fr}>
                <Accent>{pick(group.name, lang)}</Accent> :{" "}
                {group.stars.map((star) => star.label).join(", ")}
              </p>
            ))}
          </div>
        ),
      };

    case "projects":
      return {
        output: (
          <div>
            {missions.map((mission) => (
              <p key={mission.slug}>
                <span className="text-white/40">{mission.number}</span>{" "}
                <Accent>{pick(mission.title, lang)}</Accent> ·{" "}
                {pick(mission.subtitle, lang)}{" "}
                <span
                  className={
                    mission.status === "done"
                      ? "text-green-400"
                      : "text-amber-300"
                  }
                >
                  [{t.missions.status[mission.status]}]
                </span>
              </p>
            ))}
            <p className="mt-1 text-white/40">
              {tt.projectsHintPre}
              <Accent>{tt.projectsHintCmd}</Accent>
            </p>
          </div>
        ),
      };

    case "parcours":
    case "journey":
      return {
        output: (
          <div>
            {trajectory.map((step) => (
              <p key={step.title.fr}>
                <span className="text-white/40">{pick(step.period, lang)}</span>{" "}
                · <Accent>{pick(step.title, lang)}</Accent> ·{" "}
                {pick(step.place, lang)}
              </p>
            ))}
          </div>
        ),
      };

    case "contact":
      return {
        output: (
          <div>
            <p>
              {tt.emailLabel}{" "}
              <a href={`mailto:${EMAIL}`} className="text-accent underline">
                {EMAIL}
              </a>
            </p>
            <p>
              {tt.githubLabel}{" "}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                github.com/Pier-12
              </a>
            </p>
            <p className="mt-1 text-white/40">
              {tt.contactHintPre}
              <Accent>{tt.contactHintCmd}</Accent>
            </p>
          </div>
        ),
      };

    case "cv":
      return {
        output: (
          <p>
            {tt.cvPre}
            <Accent>{tt.cvButton}</Accent>
            {tt.cvPost}
          </p>
        ),
        exit: { delay: 700, then: () => navigate("/cv") },
      };

    case "goto": {
      if (!args[0]) {
        return {
          output: (
            <p>
              {tt.gotoUsagePre}
              <Accent>{tt.gotoUsageCmd}</Accent>
              {tt.gotoUsageMid}
              {sections}
            </p>
          ),
        };
      }
      const target = SECTION_ALIASES[normalize(args[0])];
      if (!target) {
        return {
          output: (
            <p className="text-red-300">
              {tt.unknownSection(args[0], sections)}
            </p>
          ),
        };
      }
      return {
        output: (
          <p>
            {tt.navigating}
            <Accent>{target}</Accent>…
          </p>
        ),
        exit: { delay: 500, then: () => scrollToSection(target) },
      };
    }

    case "date":
      return {
        output: (
          <p>
            {new Intl.DateTimeFormat(t.locale, {
              dateStyle: "full",
              timeStyle: "medium",
              timeZone: "Europe/Paris",
            }).format(new Date())}
          </p>
        ),
      };

    case "echo":
      return { output: <p>{input.slice(rawName.length).trim()}</p> };

    case "clear":
      return { clear: true };

    case "exit":
      return { exit: { delay: 0 } };

    default:
      return {
        output: (
          <p>
            <span className="text-red-300">{tt.notFound(rawName)}</span>
            {tt.notFoundPre}
            <Accent>help</Accent>
            {tt.notFoundPost}
          </p>
        ),
      };
  }
}

export default function Terminal() {
  const reduceMotion = useReducedMotion() ?? false;
  const router = useRouter();
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<Line[]>(() => [
    { id: 0, kind: "welcome", content: null },
  ]);

  const nextId = useRef(1);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const openRef = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const makeLine = (kind: "input" | "output", content: ReactNode): Line => ({
    id: nextId.current++,
    kind,
    content,
  });

  const show = useCallback(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    previousFocus.current?.focus();
  }, []);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Touche ² (ou `) et ouverture depuis la palette
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.code !== "Backquote" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const isTyping = target?.closest(
        "input, textarea, [contenteditable='true']",
      );

      if (openRef.current) {
        event.preventDefault();
        hide();
      } else if (!isTyping) {
        event.preventDefault();
        show();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_TERMINAL_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_TERMINAL_EVENT, show);
    };
  }, [show, hide]);

  // La page ne défile plus pendant que le terminal est ouvert
  useEffect(() => {
    setScrollLocked(open);
    return () => setScrollLocked(false);
  }, [open]);

  // Défile automatiquement vers la dernière ligne
  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [lines, open]);

  function print(content: ReactNode) {
    const line = makeLine("output", content);
    setLines((previous) => [...previous, line]);
  }

  function submit() {
    const raw = value;
    setValue("");

    if (raw.trim()) history.current.push(raw);
    historyIndex.current = history.current.length;

    const result = runCommand(raw, (path) => router.push(path), lang);

    if (result.clear) {
      setLines([]);
      return;
    }

    const newLines = [makeLine("input", raw)];
    if (result.output) newLines.push(makeLine("output", result.output));
    setLines((previous) => [...previous, ...newLines]);

    if (result.exit) {
      const { delay, then } = result.exit;
      setTimeout(() => {
        hide();
        if (then) setTimeout(then, 60);
      }, delay);
    }
  }

  function autocomplete() {
    const parts = value.split(" ");

    // Complète le nom de la commande
    if (parts.length === 1) {
      const start = normalize(parts[0]);
      if (!start) return;
      const commandNames = t.terminal.commands.map((command) => command.name);
      const matches = commandNames.filter((name) => name.startsWith(start));
      if (matches.length === 1) {
        const needsArgument = matches[0] === "goto" || matches[0] === "echo";
        setValue(matches[0] + (needsArgument ? " " : ""));
      } else if (matches.length > 1) {
        print(<p className="text-white/60">{matches.join("   ")}</p>);
      }
      return;
    }

    // Complète la section après « goto »
    if (normalize(parts[0]) === "goto" && parts.length === 2) {
      const start = normalize(parts[1]);
      const matches = t.terminal.sections.filter((section) =>
        section.startsWith(start),
      );
      if (matches.length === 1) {
        setValue(`goto ${matches[0]}`);
      } else if (matches.length > 1) {
        print(<p className="text-white/60">{matches.join("   ")}</p>);
      }
    }
  }

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    } else if (event.key === "Tab") {
      event.preventDefault();
      autocomplete();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.current.length === 0) return;
      historyIndex.current = Math.max(0, historyIndex.current - 1);
      setValue(history.current[historyIndex.current]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex.current = Math.min(
        history.current.length,
        historyIndex.current + 1,
      );
      setValue(
        historyIndex.current === history.current.length
          ? ""
          : history.current[historyIndex.current],
      );
    } else if (event.key === "Escape") {
      event.preventDefault();
      hide();
    } else if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setLines([]);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Fond assombri : un clic ferme le terminal */}
          <motion.div
            key="terminal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-105 bg-black/40"
            onClick={hide}
            aria-hidden
          />

          <motion.div
            key="terminal-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Terminal"
            initial={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => inputRef.current?.focus()}
            className="fixed inset-x-0 top-0 z-110 flex h-[65vh] flex-col border-b border-accent/30 bg-[#05050b]/95 font-mono text-sm shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            {/* Barre de titre */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-white/50">
              <span>{t.terminal.title}</span>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline">{t.terminal.closeHint}</span>
                <button
                  type="button"
                  onClick={hide}
                  aria-label={t.terminal.closeAria}
                  className="rounded px-2 py-0.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Sortie et ligne de commande */}
            <div
              ref={outputRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 py-4 leading-relaxed text-white/85"
            >
              <div aria-live="polite">
                {lines.map((line) => (
                  <div key={line.id} className="mb-1 warp-break-words">
                    {line.kind === "welcome" ? (
                      <Welcome t={t} />
                    ) : line.kind === "input" ? (
                      <p className="flex gap-2">
                        <Prompt />
                        <span className="text-white">{line.content}</span>
                      </p>
                    ) : (
                      line.content
                    )}
                  </div>
                ))}
              </div>

              <label className="flex gap-2">
                <Prompt />
                <input
                  ref={inputRef}
                  autoFocus
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={onInputKeyDown}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  aria-label={t.terminal.cmdAria}
                  className="flex-1 bg-transparent text-white caret-accent outline-none"
                />
              </label>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
