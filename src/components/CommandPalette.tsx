"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { missions } from "@/data/missions";
import { pick } from "@/lib/lang";
import { useLang, useT } from "@/lib/useLang";
import { scrollToSection, setScrollLocked } from "@/lib/scroll";
import { OPEN_PALETTE_EVENT, openTerminal } from "@/lib/events";

const EMAIL = "pierre.peschard1@gmail.com";
const GITHUB_URL = "https://github.com/Pier-12";

type CommandGroup = "navigation" | "projects" | "contact" | "tools";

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
  return value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function CommandPalette() {
  const reduceMotion = useReducedMotion() ?? false;
  const router = useRouter();
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState("");

  const openRef = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);

  const commands = useMemo<Command[]>(() => {
    // Les mots-clés contiennent les deux langues : la recherche marche dans les deux
    const navigation: Command[] = [
      {
        id: "accueil",
        hint: "01",
        keywords: "accueil home debut haut launch lancement",
      },
      {
        id: "competences",
        hint: "02",
        keywords: "competences skills constellations technos stack",
      },
      {
        id: "projets",
        hint: "03",
        keywords: "projets projects missions work realisations",
      },
      {
        id: "parcours",
        hint: "04",
        keywords:
          "parcours journey trajectoire trajectory experience formation education stage internship",
      },
      {
        id: "contact",
        hint: "05",
        keywords: "contact transmission message email formulaire form",
      },
    ].map((section) => ({
      id: `nav-${section.id}`,
      group: "navigation" as const,
      label: `${t.palette.goTo}${t.palette.nav[section.id]}`,
      icon: "#",
      hint: section.hint,
      keywords: section.keywords,
      run: () => scrollToSection(section.id),
    }));

    const projects: Command[] = missions.flatMap((mission) => [
      {
        id: `project-${mission.slug}`,
        group: "projects" as const,
        label: `${t.palette.mission} ${mission.number} · ${pick(mission.title, lang)}`,
        icon: "◆",
        hint: t.missions.status[mission.status],
        keywords: `${mission.subtitle.fr} ${mission.subtitle.en} ${mission.stack.join(" ")} projet project`,
        run: () => scrollToSection("projets"),
      },
      ...mission.links.map((link) => ({
        id: `link-${mission.slug}-${link.href}`,
        group: "projects" as const,
        label: `${pick(link.label, lang)} : ${pick(mission.title, lang)}`,
        icon: "↗",
        keywords: `${mission.title.fr} ${mission.title.en} code source source code depot repository lien link`,
        run: () => openExternal(link.href),
      })),
    ]);

    const contact: Command[] = [
      {
        id: "cv",
        group: "contact",
        label: t.palette.cv,
        icon: "▤",
        keywords: "cv resume curriculum pdf telecharger download",
        run: () => router.push("/cv"),
      },
      {
        id: "copy-email",
        group: "contact",
        label: t.palette.copyEmail,
        icon: "⧉",
        keywords: "mail clipboard presse-papier copy",
        feedback: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            return t.palette.emailCopied;
          } catch {
            return t.palette.copyFailed(EMAIL);
          }
        },
      },
      {
        id: "write-email",
        group: "contact",
        label: t.palette.writeEmail,
        icon: "@",
        keywords: "mail mailto envoyer send write ecrire",
        run: () => {
          window.location.href = `mailto:${EMAIL}`;
        },
      },
      {
        id: "github",
        group: "contact",
        label: t.palette.github,
        icon: "↗",
        keywords: "code profil profile pier-12",
        run: () => openExternal(GITHUB_URL),
      },
    ];

    const tools: Command[] = [
      {
        id: "terminal",
        group: "tools",
        label: t.palette.terminal,
        icon: ">_",
        hint: "²",
        keywords: "console shell commandes commands cli",
        run: () => openTerminal(),
      },
    ];

    return [...navigation, ...projects, ...contact, ...tools];
  }, [router, t, lang]);

  // Filtrage : tous les mots tapés doivent être trouvés
  const filtered = useMemo(() => {
    const tokens = normalize(query).split(" ").filter(Boolean);
    if (tokens.length === 0) return commands;
    return commands.filter((command) => {
      const haystack = normalize(
        `${command.label} ${command.keywords} ${t.palette.groups[command.group]}`,
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [commands, query, t]);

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
          className="fixed inset-0 z-100 flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) hide();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.palette.aria}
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
                aria-label={t.palette.search}
                placeholder={t.palette.placeholder}
                className="flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/30"
              />
              <kbd className="rounded border border-white/20 px-1.5 py-0.5 font-mono text-[10px] text-white/50">
                {t.palette.esc}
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
                  {t.palette.none(query)}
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
                        {t.palette.groups[command.group]}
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
                  <span>{t.palette.help}</span>
                  <span>{t.palette.close}</span>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
