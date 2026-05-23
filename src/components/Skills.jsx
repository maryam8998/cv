import { resumeData } from '../data/resumeData';

export default function Skills() {
  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-12">Skills & Technical Expertise</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeData.skills.map((skillGroup, index) => (
            <div
              key={index}
              className="glass p-8 rounded-2xl fade-in-up card-hover"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <h3 className="text-lg md:text-xl font-bold gradient-text mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, idx) => (
                  <span key={idx} className="skill-badge text-xs md:text-sm">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}