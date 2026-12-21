"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  FileText,
  Layers,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  UserCheck,
  Eye,
} from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { useToast } from "./ToastProvider";
import styles from "./CommandPalette.module.css";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  keywords: string;
  icon: typeof Search;
  action: () => void;
}

export function CommandPalette() {
  const { paletteOpen } = useTheme();
  if (!paletteOpen) return null;
  return <CommandPaletteDialog />;
}

function CommandPaletteDialog() {
  const router = useRouter();
  const {
    setPaletteOpen,
    theme,
    toggleTheme,
    a11yAudit,
    toggleA11yAudit,
    setBriefOpen,
  } = useTheme();
  const { showToast } = useToast();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: "brief",
        label: "Open 30-Second Recruiter Brief",
        group: "Recruiter",
        keywords: "summary pitch hiring recruiter notice period experience",
        icon: UserCheck,
        action: () => setBriefOpen(true),
      },
      {
        id: "resume",
        label: "Open Print / PDF Resume",
        group: "Recruiter",
        keywords: "cv pdf download print ats",
        icon: FileText,
        action: () => router.push("/resume"),
      },
      {
        id: "copy-email",
        label: `Copy Email (${PORTFOLIO.profile.email})`,
        group: "Actions",
        keywords: "contact mail copy email hire",
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PORTFOLIO.profile.email);
          showToast("Email copied to clipboard");
        },
      },
      {
        id: "theme",
        label: `Switch to ${theme === "light" ? "Dark" : "Light"} Mode`,
        group: "Preferences",
        keywords: "theme dark light color mode appearance",
        icon: theme === "light" ? Moon : Sun,
        action: () => toggleTheme(),
      },
      {
        id: "a11y",
        label: a11yAudit
          ? "Hide Accessibility Landmark Outlines"
          : "Inspect Accessibility Landmarks",
        group: "Preferences",
        keywords: "a11y wcag aria outline focus accessibility audit",
        icon: Eye,
        action: () => {
          toggleA11yAudit();
          showToast(
            a11yAudit
              ? "Accessibility outlines hidden"
              : "Showing semantic landmarks & interactive bounds"
          );
        },
      },
      {
        id: "nav-work",
        label: "Jump to Selected Case Studies",
        group: "Navigation",
        keywords: "projects portfolio work case studies",
        icon: Layers,
        action: () => router.push("/#work"),
      },
      {
        id: "nav-lab",
        label: "Jump to Interactive UI Craft Lab",
        group: "Navigation",
        keywords: "demo interactive tokens table accessibility lab",
        icon: Sparkles,
        action: () => router.push("/#craft-lab"),
      },
      {
        id: "nav-exp",
        label: "Jump to Career Experience",
        group: "Navigation",
        keywords: "history jobs roles timeline companies",
        icon: Briefcase,
        action: () => router.push("/#experience"),
      },
      {
        id: "nav-contact",
        label: "Jump to Contact Form",
        group: "Navigation",
        keywords: "message reach out interview schedule",
        icon: Mail,
        action: () => router.push("/#contact"),
      },
    ];

    const projectItems: CommandItem[] = PORTFOLIO.projects.map((project) => ({
      id: `proj-${project.slug}`,
      label: project.title,
      group: "Case Study",
      keywords: `${project.category} ${project.stack.join(" ")} ${project.company}`,
      icon: ArrowUpRight,
      action: () => router.push(`/projects/${project.slug}`),
    }));

    return [...base, ...projectItems];
  }, [a11yAudit, router, setBriefOpen, showToast, theme, toggleA11yAudit, toggleTheme]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed) ||
        item.keywords.toLowerCase().includes(trimmed)
    );
  }, [commands, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1)
      );
    } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
      event.preventDefault();
      filtered[safeActiveIndex].action();
      setPaletteOpen(false);
    }
  };

  return (
    <div
      className={`${styles.backdrop} no-print`}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setPaletteOpen(false)}
    >
      <div
        className={styles.dialog}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.inputRow}>
          <Search size={17} className={styles.searchIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a case study, resume, theme, or action…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-list"
            id="command-palette-input"
          />
          <button
            type="button"
            className={styles.escBtn}
            onClick={() => setPaletteOpen(false)}
          >
            Esc
          </button>
        </div>

        <ul
          id="command-palette-list"
          className={styles.list}
          role="listbox"
          aria-label="Quick commands"
        >
          {filtered.length === 0 ? (
            <li className={styles.empty}>No matching commands for “{query}”.</li>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={item.id} role="option" aria-selected={idx === safeActiveIndex}>
                  <button
                    type="button"
                    className={styles.item}
                    data-active={idx === safeActiveIndex}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.action();
                      setPaletteOpen(false);
                    }}
                  >
                    <span className={styles.itemLeft}>
                      <Icon size={15} className={styles.itemIcon} aria-hidden="true" />
                      <span className={styles.itemLabel}>{item.label}</span>
                    </span>
                    <span className={styles.itemGroup}>{item.group}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className={styles.footer}>
          <div className={styles.hintRow}>
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span>⌘K</span>
        </div>
      </div>
    </div>
  );
}
