import { ArrowDown, Flame, BookOpen, CheckSquare, Zap } from 'lucide-react';

export default function Hero({
  track,
  onTrackChange,
  totalSubjects,
  totalTopics,
  checkedCount,
  preparedCount,
  totalRepeated,
  onJump,
}) {
  const pct = totalTopics > 0 ? Math.round((checkedCount / totalTopics) * 100) : 0;

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-kicker">
              <span>BIHAR ENGINEERING UNIVERSITY</span>
              <span style={{ opacity: 0.35 }}>•</span>
              <span className="hero-kicker-accent">B.TECH CSE • 3RD SEMESTER</span>
              <span style={{ opacity: 0.35 }}>•</span>
              <span>FREE & ZERO LOGIN</span>
            </div>

            <h1 className="hero-title">
              10 Years of BEU Exams, Mapped &amp; Ready to Scroll.
            </h1>

            <p className="hero-subtitle">
              Every verified previous year question paper, exact repetition year stamp, unit-wise
              syllabus checklist, lab manual, and formula sheet across both the{' '}
              <strong style={{ color: 'var(--ink-primary)' }}>New 2024–28 Curriculum</strong> and{' '}
              <strong style={{ color: 'var(--ink-primary)' }}>Legacy AKU/BEU (2015–24)</strong> —
              built for uninterrupted exploration on mobile and desktop.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                id="hero-btn-repeated"
                className="btn btn-primary"
                onClick={() => onJump('repeated')}
              >
                <Flame size={17} />
                <span>Repeated Questions</span>
              </button>
              <button
                type="button"
                id="hero-btn-pyq"
                className="btn btn-secondary"
                onClick={() => onJump('subjects')}
              >
                <BookOpen size={17} />
                <span>Prepare PYQ Papers</span>
              </button>
              <button
                type="button"
                id="hero-btn-mcq"
                className="btn btn-ghost"
                onClick={() => onJump('mcq')}
              >
                <Zap size={16} />
                <span>Practice Q.1 MCQs</span>
              </button>
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--ink-muted)',
                  marginBottom: '8px',
                }}
              >
                Select Curriculum Track
              </div>
              <div className="track-switcher" role="group" aria-label="Curriculum Track">
                {[
                  { id: 'all', label: 'All (New + Legacy)' },
                  { id: 'new', label: 'New 2024–28 (10530x)' },
                  { id: 'legacy', label: 'Legacy 2015–24 (1003xx)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    id={`track-btn-${opt.id}`}
                    className={`track-btn ${track === opt.id ? 'active' : ''}`}
                    onClick={() => onTrackChange(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="hero-stats-card reveal visible" aria-label="Archive overview metrics">
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">2015–25</div>
                <div className="stat-label">Exam Archive Span</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{totalSubjects}</div>
                <div className="stat-label">Theory Subjects</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{totalRepeated}</div>
                <div className="stat-label">Repeated Patterns</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">70 / 30</div>
                <div className="stat-label">ESE / IA Pattern</div>
              </div>
            </div>

            <div className="progress-snapshot">
              <div className="progress-snapshot-top">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckSquare size={13} color="#2BB5A0" />
                  Syllabus Progress (Saved Locally)
                </span>
                <span>
                  {checkedCount}/{totalTopics} ({pct}%)
                </span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="progress-snapshot" style={{ marginTop: 14 }}>
              <div className="progress-snapshot-top">
                <span>Repeated Qs Prepared</span>
                <span>
                  {preparedCount}/{totalRepeated}
                </span>
              </div>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${totalRepeated > 0 ? Math.round((preparedCount / totalRepeated) * 100) : 0}%`,
                    background: 'linear-gradient(90deg, #E85D2F, #D9A441)',
                  }}
                />
              </div>
            </div>

            <p
              style={{
                marginTop: 18,
                fontSize: '0.78rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.5,
              }}
            >
              No account, no paywall, no ads. Progress is saved directly in your browser’s
              local storage so it persists every time you return.
            </p>
          </aside>
        </div>

        <button
          type="button"
          className="hero-scroll-hint"
          onClick={() => onJump('overview')}
        >
          <ArrowDown size={14} />
          <span>Scroll continuously to explore every subject &amp; 10-year pattern</span>
        </button>
      </div>
    </section>
  );
}
