import { resumeData } from '../data/resumeData';

export default function Experience() {
  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-12">Professional Experience</h2>

        <div className="space-y-8">
          {resumeData.experience.map((exp, index) => (
            <div
              key={exp.id}
              className="glass p-8 md:p-10 rounded-2xl fade-in-up card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 md:gap-6 mb-6">
                <div className="text-4xl flex-shrink-0">{exp.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl md:text-3xl font-bold text-dark mb-2">{exp.title}</h3>
                  <p className="text-accent font-semibold mb-1">{exp.company}</p>
                  <p className="text-text text-opacity-60 text-sm">{exp.duration}</p>
                </div>
              </div>

              <ul className="space-y-3 md:space-y-4">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex gap-3 md:gap-4 text-text text-opacity-80">
                    <span className="text-gold flex-shrink-0 font-bold mt-1">•</span>
                    <span className="text-sm md:text-base">{resp}</span>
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