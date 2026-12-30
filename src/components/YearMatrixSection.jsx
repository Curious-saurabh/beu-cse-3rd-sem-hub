import { Info } from 'lucide-react';

const YEARS = [2015, 2016, 2018, 2019, 2020, 2022, 2023, 2024, 2025];

export default function YearMatrixSection({ subjects, onJumpToSubject }) {
  return (
    <section id="matrix" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div className="eyebrow">Decade Coverage &amp; Exam Blueprint</div>
          <h2 className="section-title">10-Year Subject Availability Matrix</h2>
          <p className="section-desc">
            Transparent audit of verified Bihar Engineering University (BEU) and predecessor
            Aryabhatta Knowledge University (AKU) exam papers from 2015 to 2025. Click any
            subject row to jump directly into its full chapter below.
          </p>
        </div>

        <div className="analytics-grid">
          <div className="surface-panel reveal reveal-delay-1">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 18,
              }}
            >
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                Verified Exam Sessions (2015–2025)
              </strong>
              <div style={{ display: 'flex', gap: 14, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span className="matrix-dot verified" style={{ width: 10, height: 10 }} /> Core / New Verified
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span className="matrix-dot legacy" style={{ width: 10, height: 10 }} /> Legacy Code / Backlog
                </span>
              </div>
            </div>

            <div className="matrix-scroll">
              <table className="year-matrix">
                <thead>
                  <tr>
                    <th>Subject / Code</th>
                    {YEARS.map((y) => (
                      <th key={y}>{y}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((sub) => (
                    <tr key={sub.id}>
                      <td>
                        <button
                          type="button"
                          className="matrix-subject-link"
                          onClick={() => onJumpToSubject(sub.id)}
                        >
                          <strong>{sub.shortName}</strong>
                          <span>
                            {sub.code}
                            {sub.legacyCode ? ` / ${sub.legacyCode}` : ''} • {sub.credits} Cr
                          </span>
                        </button>
                      </td>
                      {YEARS.map((yr) => {
                        const hit = sub.verifiedYears.includes(yr);
                        const isLegacy = sub.track === 'legacy' || (sub.id === 'de' && yr < 2025);
                        return (
                          <td key={yr}>
                            <span
                              className={`matrix-dot ${hit ? (isLegacy ? 'legacy' : 'verified') : ''}`}
                              title={
                                hit
                                  ? `${sub.shortName} — ${yr} session covered`
                                  : `Not separately indexed for ${yr}`
                              }
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="surface-panel reveal reveal-delay-2">
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
              BEU Official Exam Structure
            </strong>
            <div className="pattern-list">
              <div className="pattern-row">
                <span>End Semester Exam (ESE)</span>
                <strong>70 Marks / 3 Hrs</strong>
              </div>
              <div className="pattern-row">
                <span>Internal Assessment (IA)</span>
                <strong>30 Marks</strong>
              </div>
              <div className="pattern-row">
                <span>Total Questions Printed</span>
                <strong>9 Questions</strong>
              </div>
              <div className="pattern-row">
                <span>Questions to Attempt</span>
                <strong>5 Questions</strong>
              </div>
              <div className="pattern-row">
                <span>Q.1 Compulsory Section</span>
                <strong>7 × 2 = 14 Marks</strong>
              </div>
              <div className="pattern-row">
                <span>Q.2 to Q.9 Descriptive</span>
                <strong>4 × 14 = 56 Marks</strong>
              </div>
              <div className="pattern-row" style={{ borderBottom: 'none' }}>
                <span>New Sem-III Total Credits</span>
                <strong>25 Credits (12 Courses)</strong>
              </div>
            </div>

            <div className="honesty-callout">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, marginBottom: 4 }}>
                <Info size={14} />
                <span>Curriculum Transition Transparency</span>
              </div>
              BEU revised CSE 3rd Sem starting <strong>2024–28</strong>: Digital Electronics, OOP Java,
              Discrete Math, OS, UHV &amp; IKS replaced Analog Circuits, C++, Math-III &amp; Technical
              Writing. DSA (<code>105302</code> / <code>100304</code>), DMGT (<code>105304</code>), and OS
              (<code>105305</code>) carry full multi-year transcripts. Brand-new papers (Java/UHV/IKS)
              combine 2024–25 official exams with mapped legacy/bank foundations.
            </div>
          </div>
        </div>

        {/* Horizontal Quick Jump Subject Ribbon */}
        <div style={{ marginTop: 32 }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--ink-muted)',
              marginBottom: 8,
            }}
          >
            Jump directly to any subject chapter →
          </div>
          <div className="subject-jump-ribbon">
            {subjects.map((s) => (
              <button
                key={s.id}
                type="button"
                className="jump-chip"
                onClick={() => onJumpToSubject(s.id)}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 99,
                    background: s.accent,
                    flexShrink: 0,
                  }}
                />
                <span>{s.shortName}</span>
                <span className="jump-chip-code">{s.code}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
