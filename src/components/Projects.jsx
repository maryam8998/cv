import { Code2 } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Projects() {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-12">Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {resumeData.projects.map((project, index) => (
            <div
              key={project.id}
              className="glass p-8 rounded-2xl fade-in-up card-hover flex flex-col"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="icon-box flex-shrink-0">
                  <Code2 className="text-accent" size={24} />
                </div>
                <h3 className="text-xl font-bold text-dark flex-1">{project.title}</h3>
              </div>

              <p className="text-text text-opacity-75 text-sm mb-4 flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-blue-100">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="skill-badge">{t}</span>
                ))}
              </div>

              <ul className="space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="text-text text-opacity-75 text-sm flex gap-2">
                    <span className="text-success flex-shrink-0 font-bold">✓</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}