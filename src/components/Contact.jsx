import { Mail, MapPin } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Contact() {
    const subject = encodeURIComponent("Opportunity / Inquiry — Om Ghorpade");
    const body = encodeURIComponent(
    "Hi Om,\n\nI came across your portfolio and would like to connect regarding a software development opportunity.\n\nBest regards,\n"
);
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`;
  return (
    <section id="contact" className="border-t border-border bg-surface py-20">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-wider text-slate mb-2">
          04 / Contact
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">
          Let&apos;s Connect
        </h2>
        <p className="text-sm md:text-base text-slate max-w-xl leading-relaxed mb-8">
          I&apos;m actively looking for entry-level Java Backend and Full-Stack
          Developer opportunities. Feel free to reach out by email or LinkedIn.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <a
         href={gmailUrl}
         target="_blank"
         rel="noreferrer"
         className="inline-flex items-center justify-center gap-2 bg-ink text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-accent transition-colors"
         >
         <Mail className="w-4 h-4" />
         {profile.email}
      </a>
          <div className="inline-flex items-center gap-2 text-sm text-slate px-2">
            <MapPin className="w-4 h-4 text-accent" />
            {profile.location}
          </div>
        </div>
      </div>

      <footer className="max-w-5xl mx-auto px-6 mt-16 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Vite & Tailwind CSS</span>
      </footer>
    </section>
  );
}