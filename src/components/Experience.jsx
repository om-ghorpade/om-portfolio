import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-border bg-surface/60 py-20"
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-wider text-slate mb-2">
          02 / Background
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-ink mb-10">
          Experience & Education
        </h2>

        <div className="space-y-6 border-l border-border pl-6">
          {experience.map((item) => (
            <div key={item.title} className="relative">
              <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-canvas" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <span className="font-mono text-xs text-slate">
                  {item.period}
                </span>
              </div>
              <p className="text-sm font-medium text-accent mt-0.5">
                {item.org}
              </p>
              <p className="text-sm text-slate mt-2 max-w-2xl leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}