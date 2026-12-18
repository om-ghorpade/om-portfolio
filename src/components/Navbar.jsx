import { profile } from "../data/portfolioData";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-canvas/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-semibold text-ink tracking-tight">
          {profile.name}
          <span className="text-accent">.</span>
        </a>

        <div className="hidden sm:flex items-center gap-6 text-sm text-slate">
          <a href="#projects" className="hover:text-ink transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-ink transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-ink transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-ink transition-colors">
            Contact
          </a>
        </div>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-mono font-medium border border-border bg-surface text-ink px-3 py-1.5 rounded-lg hover:border-accent hover:text-accent transition-colors"
        >
          Resume ↗
        </a>
      </nav>
    </header>
  );
}