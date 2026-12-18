import { Code2, ExternalLink } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-wider text-slate mb-2">
        01 / Featured Work
      </p>
      <h2 className="text-2xl md:text-3xl font-bold text-ink mb-8">Projects</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-between transition-colors duration-200 hover:border-accent"
          >
            <div>
              <span className="font-mono text-xs text-accent">
                {project.category}
              </span>
              <h3 className="text-lg font-semibold text-ink mt-1">
                {project.title}
              </h3>
              <p className="text-sm text-slate mt-3 leading-relaxed">
                <strong className="text-ink font-medium">Problem:</strong>{" "}
                {project.problem}
              </p>
              <p className="text-sm text-slate mt-2 leading-relaxed">
                <strong className="text-ink font-medium">Built:</strong>{" "}
                {project.contribution}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs bg-canvas text-ink border border-border px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-5 mt-6 pt-4 border-t border-border text-sm font-medium">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}