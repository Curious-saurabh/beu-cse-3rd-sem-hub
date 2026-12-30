import { ExternalLink, Printer } from 'lucide-react';

export default function Footer({ subjects, onJump, onPrint }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 12 }}>
              <span className="brand-mark">III</span>
              <span>BEU·CSE Archive</span>
            </div>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--ink-secondary)',
                maxWidth: 440,
                lineHeight: 1.65,
                marginBottom: 18,
              }}
            >
              An open, free, zero-login educational companion for Bihar Engineering University
              (BEU Patna) B.Tech CSE 3rd Semester students. Built for effortless scrolling, deep
              revision, and mobile-friendly exam preparation.
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onPrint}>
              <Printer size={14} />
              <span>Print / Save Complete Study Sheet as PDF</span>
            </button>
          </div>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--ink-muted)',
                marginBottom: 12,
              }}
            >
              Quick Navigation
            </div>
            <div className="footer-links">
              <a href="#top" onClick={(e) => { e.preventDefault(); onJump('top'); }}>Top / Hero</a>
              <a href="#matrix" onClick={(e) => { e.preventDefault(); onJump('matrix'); }}>10-Year Matrix</a>
              <a href="#repeated" onClick={(e) => { e.preventDefault(); onJump('repeated'); }}>Repeated Questions</a>
              <a href="#subjects" onClick={(e) => { e.preventDefault(); onJump('subjects'); }}>All Subject Chapters</a>
              <a href="#mcq" onClick={(e) => { e.preventDefault(); onJump('mcq'); }}>Q.1 MCQ Trainer</a>
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--ink-muted)',
                marginBottom: 12,
              }}
            >
              Subjects Covered ({subjects.length})
            </div>
            <div className="footer-links">
              {subjects.slice(0, 7).map((s) => (
                <a
                  key={s.id}
                  href={`#subject-${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onJump(`subject-${s.id}`);
                  }}
                >
                  {s.code} — {s.shortName}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            Independent student resource • Official notices, regulations &amp; results live on{' '}
            <a
              href="https://beu-bih.ac.in/"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-teal)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              beu-bih.ac.in <ExternalLink size={12} />
            </a>
          </span>
          <span>Zero Login • Local Progress • Open Source</span>
        </div>
      </div>
    </footer>
  );
}
