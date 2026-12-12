"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { missions } from "@/data/missions";
import { scrollToSection, setScrollLocked } from "@/lib/scroll";
import { OPEN_PALETTE_EVENT, openTerminal } from "@/lib/events";

const EMAIL = "pierre.peschard1@gmail.com";
const GITHUB_URL = "https://github.com/Pier-12";

type CommandGroup = "Navigation" | "Projets" | "Contact" | "Outils";

type Command = {
  id: string;
  group: CommandGroup;
  label: string;
  icon: string;
  hint?: string;
  keywords: string;
  // Si true, la palette affiche un message avant de se fermer
  feedback?: boolean;
  run: () => void | string | Promise<void | string>;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function CommandPalette() {
  const reduceMotion = useReducedMotion() ?? false;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState("");

  const openRef = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);

  const commands = useMemo<Command[]>(() => {
    const navigation: Command[] = [
      {
        id: "accueil",
        label: "Lancement",
        hint: "01",
        keywords: "accueil home debut haut",
      },
      {
        id: "competences",
        label: "Compétences",
        hint: "02",
        keywords: "skills constellations technos stack",
      },
      {
        id: "projets",
        label: "Missions",
        hint: "03",
        keywords: "projets work realisations",
      },
      {
        id: "parcours",
        label: "Parcours",
        hint: "04",
        keywords: "trajectoire experience formation stage",
      },
      {
        id: "contact",
        label: "Contact",
        hint: "05",
        keywords: "transmission message email formulaire",
      },
    ].map((section) => ({
      id: `nav-${section.id}`,
      group: "Navigation" as const,
      label: `Aller à : ${section.label}`,
      icon: "#",
      hint: section.hint,
      keywords: section.keywords,
      run: () => scrollToSection(section.id),
    }));

    const projects: Command[] = missions.flatMap((mission) => [
      {
        id: `project-${mission.slug}`,
        group: "Projets" as const,
        label: `Mission ${mission.number} · ${mission.title}`,
        icon: "◆",
        hint: mission.status,
        keywords: `${mission.subtitle} ${mission.stack.join(" ")} projet`,
        run: () => scrollToSection("projets"),
      },
      ...mission.links.map((link) => ({
        id: `link-${mission.slug}-${link.href}`,
        group: "Projets" as const,
        label: `${link.label} : ${mission.title}`,
        icon: "↗",
        keywords: `${mission.title} code source depot lien`,
        run: () => openExternal(link.href),
      })),
    ]);

    const contact: Command[] = [
      {
        id: "cv",
        group: "Contact",
        label: "Voir et télécharger mon CV",
        icon: "▤",
        keywords: "cv resume curriculum pdf telecharger",
        run: () => router.push("/cv"),
      },
      {
        id: "copy-email",
        group: "Contact",
        label: "Copier mon adresse email",
        icon: "⧉",
        keywords: "mail clipboard presse-papier",
        feedback: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            return "✓ Email copié dans le presse-papier";
          } catch {
            return `Copie impossible : ${EMAIL}`;
          }
        },
      },
      {
        id: "write-email",
        group: "Contact",
        label: "M'écrire un email",
        icon: "@",
        keywords: "mail mailto envoyer",
        run: () => {
          window.location.href = `mailto:${EMAIL}`;
        },
      },
      {
        id: "github",
        group: "Contact",
        label: "Voir mon GitHub",
        icon: "↗",
        keywords: "code profil pier-12",
        run: () => openExternal(GITHUB_URL),
      },
    ];

    const tools: Command[] = [
      {
        id: "terminal",
        group: "Outils",
        label: "Ouvrir le terminal",
        icon: ">_",
        hint: "²",
        keywords: "console shell commandes cli",
        run: () => openTerminal(),
      },
    ];

    return [...navigation, ...projects, ...contact, ...tools];
  }, [router]);

  // Filtrage : tous les mots tapés doivent être trouvés
  const filtered = useMemo(() => {
    const tokens = normalize(query).split(" ").filter(Boolean);
    if (tokens.length === 0) return commands;
    return commands.filter((command) => {
      const haystack = normalize(
        `${command.label} ${command.keywords} ${command.group}`,
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [commands, query]);

  const safeIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0));
  const activeCommand = filtered[safeIndex];

  const show = useCallback(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);
    setFeedback("");
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    previousFocus.current?.focus();
  }, []);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Raccourci Ctrl+K / Cmd+K et ouverture depuis le bouton du header
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (openRef.current) hide();
        else show();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, show);
    };
  }, [show, hide]);

  // La page ne défile plus pendant que la palette est ouverte
  useEffect(() => {
    setScrollLocked(open);
    return () => setScrollLocked(false);
  }, [open]);

  // Garde la commande active visible dans la liste
  useEffect(() => {
    if (!activeCommand) return;
    document
      .getElementById(`command-${activeCommand.id}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeCommand]);

  async function execute(command: Command) {
    if (command.feedback) {
      const message = await command.run();
      if (typeof message === "string") setFeedback(message);
      setTimeout(hide, 900);
      return;
    }
    hide();
    // Laisse la palette se fermer et le scroll se débloquer avant d'agir
    setTimeout(() => command.run(), 60);
  }

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((safeIndex + 1) % Math.max(filtered.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (safeIndex - 1 + filtered.length) % Math.max(filtered.length, 1),
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeCommand) execute(activeCommand);
    } else if (event.key === "Escape") {
      event.preventDefault();
      hide();
    } else if (event.key === "Tab") {
      // Le focus reste dans la palette
      event.preventDefault();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) hide();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Palette de commandes"
            initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a14]/95 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          >
            {/* Champ de recherche */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="font-mono text-accent" aria-hidden>
                &gt;
              </span>
              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-activedescendant={
                  activeCommand ? `command-${activeCommand.id}` : undefined
                }
                aria-label="Rechercher une commande"
                placeholder="Tapez une commande ou cherchez…"
                className="flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/30"
              />
              <kbd className="rounded border border-white/20 px-1.5 py-0.5 font-mono text-[10px] text-white/50">
                Échap
              </kbd>
            </div>

            {/* Liste des commandes */}
            <ul
              id="command-list"
              role="listbox"
              data-lenis-prevent
              className="max-h-[50vh] overflow-y-auto p-2"
            >
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center font-mono text-sm text-white/40">
                  Aucune commande trouvée pour « {query} »
                </li>
              )}

              {filtered.map((command, index) => {
                const isActive = index === safeIndex;
                const showGroup =
                  index === 0 || filtered[index - 1].group !== command.group;

                return (
                  <li key={command.id} role="presentation">
                    {showGroup && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                        {command.group}
                      </p>
                    )}
                    <div
                      id={`command-${command.id}`}
                      role="option"
                      aria-selected={isActive}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => execute(command)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        isActive ? "bg-white/10 text-white" : "text-white/70"
                      }`}
                    >
                      <span
                        className={`w-5 text-center font-mono text-xs ${
                          isActive ? "text-accent" : "text-white/30"
                        }`}
                        aria-hidden
                      >
                        {command.icon}
                      </span>
                      <span className="flex-1">{command.label}</span>
                      {command.hint && (
                        <span className="font-mono text-[11px] text-white/30">
                          {command.hint}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Pied : aide clavier ou confirmation */}
            <div
              className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[11px] text-white/40"
              aria-live="polite"
            >
              {feedback ? (
                <span className="text-green-400">{feedback}</span>
              ) : (
                <>
                  <span>↑↓ naviguer · ↵ ouvrir</span>
                  <span>Ctrl K pour fermer</span>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
