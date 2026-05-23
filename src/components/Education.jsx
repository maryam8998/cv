import { BookOpen } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Education() {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-12">Education</h2>

        <div className="space-y-6">
          {resumeData.education.map((edu, index) => (
            <div
              key={edu.id}
              className="glass p-8 md:p-10 rounded-2xl fade-in-up card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 md:gap-6 mb-6">
                <div className="icon-box flex-shrink-0">
                  <BookOpen className="text-accent" size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl md:text-3xl font-bold text-dark mb-2">{edu.degree}</h3>
                  <p className="text-accent font-semibold mb-2">{edu.institution}</p>
                  <p className="text-text text-opacity-70 text-sm md:text-base">{edu.period}</p>
                  <p className="text-text text-opacity-60 text-sm mt-1">{edu.details}</p>
                </div>
              </div>

              <div className="border-t border-blue-100 pt-6">
                <p className="text-text font-semibold text-sm mb-3">Relevant Coursework:</p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, idx) => (
                    <span key={idx} className="skill-badge text-xs">{course}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}