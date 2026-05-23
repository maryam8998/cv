import { Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Activities() {
  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-12">Leadership & Activities</h2>

        <div className="space-y-6">
          {resumeData.activities.map((activity, index) => (
            <div
              key={activity.id}
              className="glass p-8 md:p-10 rounded-2xl fade-in-up card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 md:gap-6 mb-6">
                <div className="icon-box flex-shrink-0">
                  <Award className="text-accent" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-dark mb-2">{activity.title}</h3>
                  <p className="text-accent font-semibold mb-3">{activity.organization}</p>
                  <p className="text-text text-opacity-80">{activity.description}</p>
                </div>
              </div>

              <div className="border-t border-blue-100 pt-6">
                <ul className="space-y-3">
                  {activity.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex gap-3 text-text text-opacity-80 text-sm md:text-base">
                      <span className="text-gold flex-shrink-0 font-bold">★</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}