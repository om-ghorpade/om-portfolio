import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-wider text-slate mb-2">
        03 / Technical Stack
      </p>
      <h2 className="text-2xl md:text-3xl font-bold text-ink mb-8">Skills</h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div
            key={group.category}
            className="bg-surface border border-border rounded-xl p-5"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate mb-4">
              {group.category}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-sm font-medium text-ink flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}