import { FileText } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Navbar() {
  const handleResumeClick = () => {
    window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");

    const link = document.createElement("a");
    link.href = profile.resumeUrl;
    link.download = "Om_Ghorpade_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

        <button
          type="button"
          onClick={handleResumeClick}
          className="inline-flex items-center justify-center gap-2 border border-border bg-white text-ink text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-surface transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          Resume ↗
        </button>
      </nav>
    </header>
  );
}