import { Briefcase, Code2, LayoutGrid, UserRound } from "lucide-react";
import { TrackableLink } from "./TrackableLink";

const navLink =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-1.5 py-1 text-foreground transition-colors hover:bg-peach sm:px-2.5";

const iconClass = "size-4 shrink-0";

export function Header() {
  return (
    <header className="sticky top-3 z-30 mx-auto w-full max-w-6xl px-4 sm:top-5 sm:px-6">
      <div className="flex items-center justify-between gap-2 rounded-card bg-background px-3 py-2.5 shadow-soft sm:px-6 sm:py-3">
        <a href="#" className="shrink-0 whitespace-nowrap text-sm font-semibold tracking-tight text-foreground">
          Nat.Ho
        </a>
        <nav className="flex items-center gap-0.5 text-sm sm:gap-1" aria-label="Site">
          <a href="#projects" className={navLink} aria-label="Projects">
            <LayoutGrid className={iconClass} aria-hidden="true" />
            <span className="hidden sm:inline">Projects</span>
          </a>
          <a href="#about" className={navLink} aria-label="About">
            <UserRound className={iconClass} aria-hidden="true" />
            <span className="hidden sm:inline">About</span>
          </a>
          <a
            href="https://www.linkedin.com/in/natalie-ho-yi-na"
            target="_blank"
            rel="noopener noreferrer"
            className={navLink}
            aria-label="LinkedIn"
          >
            <Briefcase className={iconClass} aria-hidden="true" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <TrackableLink
            href="https://github.com/nathoyina"
            event="github_click"
            placement="hero"
            className={navLink}
            ariaLabel="GitHub"
          >
            <Code2 className={iconClass} aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </TrackableLink>
        </nav>
      </div>
    </header>
  );
}
