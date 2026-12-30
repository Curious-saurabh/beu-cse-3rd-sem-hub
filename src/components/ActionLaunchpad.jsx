import { ArrowRight, BookOpen, Flame, FlaskConical, Zap } from 'lucide-react';

export default function ActionLaunchpad({ onJump, onOpenSearch }) {
  const cards = [
    {
      icon: Flame,
      accent: '#E85D2F',
      title: 'Repeated Year Tracker',
      desc: 'Filter 10 years of questions by repetition count (3×, 5×, 6×+), inspect exact years asked, and read scoring blueprints.',
      action: 'Open Repeated Engine',
      onClick: () => onJump('repeated'),
    },
    {
      icon: BookOpen,
      accent: '#2BB5A0',
      title: 'Prepare PYQ Papers',
      desc: 'Scroll through complete BEU 70-mark exam paper transcripts (Q.1 MCQs + Q.2–Q.9) subject by subject without leaving the page.',
      action: 'Browse Papers',
      onClick: () => onJump('subjects'),
    },
    {
      icon: Zap,
      accent: '#D9A441',
      title: 'Q.1 MCQ Trainer',
      desc: 'Practice real compulsory 2-mark BEU MCQs from DSA, DMGT, OS, Java, C++, Digital Electronics & Math-III with instant explanations.',
      action: 'Start Quiz Mode',
      onClick: () => onJump('mcq'),
    },
    {
      icon: FlaskConical,
      accent: '#4F9CF9',
      title: 'Search Everything',
      desc: 'Instantly find any formula, syllabus unit, lab experiment, subject code (105302 / 100304), or exam question.',
      action: 'Open Search (/)',
      onClick: onOpenSearch,
    },
  ];

  return (
    <section id="overview" className="section" style={{ paddingTop: 72, paddingBottom: 40 }}>
      <div className="container">
        <div className="launchpad-grid">
          {cards.map((c, idx) => {
            const Icon = c.icon;
            return (
              <button
                key={c.title}
                type="button"
                id={`launchpad-card-${idx}`}
                className={`action-card reveal reveal-delay-${idx % 4}`}
                onClick={c.onClick}
              >
                <div>
                  <div
                    className="action-card-icon"
                    style={{ color: c.accent, marginBottom: 16 }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
                <div className="action-card-foot" style={{ color: c.accent }}>
                  <span>{c.action}</span>
                  <ArrowRight size={14} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
