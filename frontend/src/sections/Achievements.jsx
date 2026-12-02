import { Award, Building2, Calendar, Medal, Trophy } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { achievements } from '../data/achievements';

const POSITION_ICONS = {
  Winner: Trophy,
  'Third Place': Medal,
};

/**
 * Honors and Achievements section featuring colored dark cards with
 * award title, position, organization, date, and description.
 */
export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Honors & Achievements"
          title="Honors and Achievements"
          subtitle="Hackathon wins, IEEE technical competitions, and national engineering milestones."
        />

        <div className="achievements__grid">
          {achievements.map((item, index) => {
            const Icon = POSITION_ICONS[item.position] || Award;
            const accent = item.accent || 'cyan';

            return (
              <GlassCard
                key={item.id}
                delay={index * 0.08}
                className={`honor-card honor-card--${accent}`}
              >
                <div className="honor-card__top">
                  <div className={`honor-card__icon honor-card__icon--${accent}`}>
                    <Icon size={21} aria-hidden="true" />
                  </div>

                  <span className={`honor-card__position honor-card__position--${accent}`}>
                    {item.position}
                  </span>
                </div>

                <h3 className="honor-card__title">{item.title}</h3>

                <div className="honor-card__meta">
                  <span className="honor-card__meta-item">
                    <Building2 size={14} aria-hidden="true" />
                    <span>{item.organization}</span>
                  </span>
                  <span className="honor-card__meta-item">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <p className="honor-card__desc">{item.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
