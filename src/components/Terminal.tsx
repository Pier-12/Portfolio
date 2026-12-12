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
import { skillGroups } from "@/data/skills";
import { scrollToSection, setScrollLocked } from "@/lib/scroll";
import { OPEN_TERMINAL_EVENT, relaunchCountdown } from "@/lib/events";

const EMAIL = "pierre.peschard1@gmail.com";
const GITHUB_URL = "https://github.com/Pier-12";

const SECTIONS = ["accueil", "competences", "projets", "parcours", "contact"];

const SECTION_ALIASES: Record<string, string> = {
  accueil: "accueil",
  lancement: "accueil",
  home: "accueil",
  competences: "competences",
  skills: "competences",
  constellations: "competences",
  projets: "projets",
  projects: "projets",
  missions: "projets",
  parcours: "parcours",
  trajectoire: "parcours",
  contact: "contact",
  transmission: "contact",
};

const VISIBLE_COMMANDS = [
  { name: "help", usage: "help", description: "affiche cette aide" },
  { name: "whoami", usage: "whoami", description: "qui est aux commandes ?" },
  { name: "skills", usage: "skills", description: "liste mes compétences" },
  { name: "projects", usage: "projects", description: "liste mes missions" },
  {
    name: "parcours",
    usage: "parcours",
    description: "affiche ma trajectoire",
  },
  { name: "contact", usage: "contact", description: "mes coordonnées" },
  { name: "cv", usage: "cv", description: "ouvre mon CV (PDF)" },
  {
    name: "goto",
    usage: "goto <section>",
    description: "aller à une section du site",
  },
  { name: "date", usage: "date", description: "date et heure à Paris" },
  { name: "echo", usage: "echo <texte>", description: "répète le texte" },
  { name: "clear", usage: "clear", description: "efface l'écran" },
  { name: "exit", usage: "exit", description: "ferme le terminal" },
];

const COMMAND_NAMES = VISIBLE_COMMANDS.map((command) => command.name);

type Line = { id: number; kind: "input" | "output"; content: ReactNode };

type Result = {
  output?: ReactNode;
  clear?: boolean;
  exit?: { delay: number; then?: () => void };
};

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "full",
  timeStyle: "medium",
  timeZone: "Europe/Paris",
});

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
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

const WELCOME = (
  <div className="mb-3">
    <p className="text-white">Mission Control · terminal v1.0</p>
    <p className="text-white/50">
      Tapez <Accent>help</Accent> pour la liste des commandes.
    </p>
  </div>
);

function runCommand(raw: string, navigate: (path: string) => void): Result {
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
          <span className="text-green-400">Accès autorisé.</span> Excellent
          choix. Redirection vers le formulaire de contact…
        </p>
      ),
      exit: { delay: 1200, then: () => scrollToSection("contact") },
    };
  }
  if (name === "sudo") {
    return {
      output: (
        <p className="text-red-300">
          pierre n&apos;est pas dans le fichier sudoers. Cet incident sera
          signalé.
        </p>
      ),
    };
  }
  if (full.startsWith("rm -rf")) {
    return {
      output: (
        <p className="text-red-300">Bien essayé. Mission annulée… pour vous.</p>
      ),
    };
  }
  if (name === "coffee") {
    return { output: <p>Erreur 418 : je suis une théière. ☕</p> };
  }
  if (name === "launch") {
    return {
      output: <p>Relance de la séquence de lancement… T-3</p>,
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
            <p>Commandes disponibles :</p>
            <ul className="mt-1">
              {VISIBLE_COMMANDS.map((command) => (
                <li key={command.name} className="flex gap-4">
                  <span className="w-36 shrink-0 text-accent">
                    {command.usage}
                  </span>
                  <span className="text-white/60">{command.description}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-white/40">
              Astuces : Tab pour compléter, ↑ ↓ pour l&apos;historique.
              Certaines commandes sont cachées…
            </p>
          </div>
        ),
      };

    case "whoami":
      return {
        output: (
          <div>
            <p className="text-white">Pierre Peschard</p>
            <p>
              Étudiant en Bachelor Web development &amp; innovations · IIM,
              Nanterre
            </p>
            <p>Développeur web full-stack · PHP, Symfony, Next.js</p>
            <p>
              Statut : <Accent>recherche un stage de 2 à 4 mois</Accent> à
              partir du 5 avril 2027
            </p>
          </div>
        ),
      };

    case "skills":
      return {
        output: (
          <div>
            {skillGroups.map((group) => (
              <p key={group.name}>
                <Accent>{group.name}</Accent> :{" "}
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
                <Accent>{mission.title}</Accent> · {mission.subtitle}{" "}
                <span
                  className={
                    mission.status === "Terminée"
                      ? "text-green-400"
                      : "text-amber-300"
                  }
                >
                  [{mission.status}]
                </span>
              </p>
            ))}
            <p className="mt-1 text-white/40">
              Pour les voir en détail : <Accent>goto projets</Accent>
            </p>
          </div>
        ),
      };

    case "parcours":
      return {
        output: (
          <div>
            {trajectory.map((step) => (
              <p key={step.title}>
                <span className="text-white/40">{step.period}</span> ·{" "}
                <Accent>{step.title}</Accent> · {step.place}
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
              Email :{" "}
              <a href={`mailto:${EMAIL}`} className="text-accent underline">
                {EMAIL}
              </a>
            </p>
            <p>
              GitHub :{" "}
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
              Ou plus rapide : <Accent>goto contact</Accent>
            </p>
          </div>
        ),
      };

    case "cv":
      return {
        output: (
          <p>
            Ouverture de mon CV… utilisez le bouton{" "}
            <Accent>Télécharger en PDF</Accent> sur la page.
          </p>
        ),
        exit: { delay: 700, then: () => navigate("/cv") },
      };

    case "goto": {
      if (!args[0]) {
        return {
          output: (
            <p>
              Usage : <Accent>goto &lt;section&gt;</Accent> · sections :{" "}
              {SECTIONS.join(", ")}
            </p>
          ),
        };
      }
      const target = SECTION_ALIASES[normalize(args[0])];
      if (!target) {
        return {
          output: (
            <p className="text-red-300">
              Section inconnue : {args[0]}. Sections : {SECTIONS.join(", ")}
            </p>
          ),
        };
      }
      return {
        output: (
          <p>
            Navigation vers <Accent>{target}</Accent>…
          </p>
        ),
        exit: { delay: 500, then: () => scrollToSection(target) },
      };
    }

    case "date":
      return { output: <p>{dateFormatter.format(new Date())}</p> };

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
            <span className="text-red-300">
              commande introuvable : {rawName}
            </span>
            . Tapez <Accent>help</Accent> pour la liste des commandes.
          </p>
        ),
      };
  }
}

export default function Terminal() {
  const reduceMotion = useReducedMotion() ?? false;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<Line[]>(() => [
    { id: 0, kind: "output", content: WELCOME },
  ]);

  const nextId = useRef(1);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const openRef = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const makeLine = (kind: Line["kind"], content: ReactNode): Line => ({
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

    const result = runCommand(raw, (path) => router.push(path));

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
      const matches = COMMAND_NAMES.filter((name) => name.startsWith(start));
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
      const matches = SECTIONS.filter((section) => section.startsWith(start));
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
            className="fixed inset-0 z-[105] bg-black/40"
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
            className="fixed inset-x-0 top-0 z-[110] flex h-[65vh] flex-col border-b border-accent/30 bg-[#05050b]/95 font-mono text-sm shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            {/* Barre de titre */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-white/50">
              <span>pierre@mission-control · terminal</span>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline">² ou Échap pour fermer</span>
                <button
                  type="button"
                  onClick={hide}
                  aria-label="Fermer le terminal"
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
                  <div key={line.id} className="mb-1 break-words">
                    {line.kind === "input" ? (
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
                  aria-label="Commande"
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
