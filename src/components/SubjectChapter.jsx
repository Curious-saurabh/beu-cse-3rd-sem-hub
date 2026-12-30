import { useState } from 'react';
import {
  BookMarked,
  Check,
  FileText,
  Flame,
  FlaskConical,
  ListChecks,
  Sigma,
  Printer,
} from 'lucide-react';

export default function SubjectChapter({
  subject,
  papers,
  repeated,
  checkedTopics,
  onToggleTopic,
  preparedIds,
  onTogglePrepared,
  onPrint,
}) {
  const [activeTab, setActiveTab] = useState('syllabus');

  const totalTopics = subject.units.reduce((sum, u) => sum + u.topics.length, 0);
  const doneTopics = subject.units.reduce(
    (sum, u, uIdx) =>
      sum +
      u.topics.filter((_, tIdx) => checkedTopics.includes(`${subject.id}-${uIdx}-${tIdx}`)).length,
    0
  );
  const progressPct = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;

  return (
    <section
      id={`subject-${subject.id}`}
      className="chapter-section"
      data-subject-accent={subject.accent}
    >
      <div className="container">
        <div className="chapter-top reveal">
          <div>
            <div className="chapter-meta-row">
              <span
                className="chapter-badge"
                style={{ borderColor: subject.accent, color: subject.accent }}
              >
                CODE {subject.code}
                {subject.legacyCode ? ` / ${subject.legacyCode}` : ''}
                {subject.altCode ? ` / ${subject.altCode}` : ''}
              </span>
              <span className="chapter-badge">
                {subject.track === 'new' ? 'NEW 2024–28' : 'LEGACY AKU/BEU'}
              </span>
              <span className="chapter-badge">
                {subject.credits} CR ({subject.ltp})
              </span>
              <span className="chapter-badge">
                ESE {subject.ese} / IA {subject.ia}
              </span>
              {subject.labCode && (
                <span className="chapter-badge">
                  + LAB {subject.labCode} ({subject.labCredits} Cr)
                </span>
              )}
            </div>

            <h2 className="chapter-title">{subject.title}</h2>
            <p className="chapter-overview">{subject.overview}</p>
          </div>

          <div className="chapter-progress-box">
            <div className="progress-snapshot-top">
              <span>Unit Checklist</span>
              <strong style={{ color: subject.accent }}>
                {doneTopics}/{totalTopics} ({progressPct}%)
              </strong>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${progressPct}%`, background: subject.accent }}
              />
            </div>

            <div className="weightage-strip" aria-label="Estimated unit marks weightage">
              {subject.units.slice(0, 6).map((u) => (
                <div key={u.num} className="weightage-row">
                  <span>{u.num}</span>
                  <div className="weightage-bar">
                    <span
                      style={{
                        width: `${Math.min(100, u.weightage * 2.5)}%`,
                        background: subject.accent,
                      }}
                    />
                  </div>
                  <span style={{ textAlign: 'right' }}>{u.weightage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Tab Switcher */}
        <div className="chapter-tabs" role="tablist" aria-label={`${subject.shortName} resources`}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'syllabus'}
            className={`tab-btn ${activeTab === 'syllabus' ? 'active' : ''}`}
            onClick={() => setActiveTab('syllabus')}
          >
            <ListChecks size={15} />
            <span>Syllabus Units ({subject.units.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'papers'}
            className={`tab-btn ${activeTab === 'papers' ? 'active' : ''}`}
            onClick={() => setActiveTab('papers')}
          >
            <FileText size={15} />
            <span>Exam Papers ({papers.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'repeated'}
            className={`tab-btn ${activeTab === 'repeated' ? 'active' : ''}`}
            onClick={() => setActiveTab('repeated')}
          >
            <Flame size={15} />
            <span>Repeated Qs ({repeated.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'formulas'}
            className={`tab-btn ${activeTab === 'formulas' ? 'active' : ''}`}
            onClick={() => setActiveTab('formulas')}
          >
            <Sigma size={15} />
            <span>Formula Sheet ({subject.cheatSheet.length})</span>
          </button>

          {subject.labExperiments && subject.labExperiments.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lab'}
              className={`tab-btn ${activeTab === 'lab' ? 'active' : ''}`}
              onClick={() => setActiveTab('lab')}
            >
              <FlaskConical size={15} />
              <span>Lab ({subject.labCode})</span>
            </button>
          )}
        </div>

        {/* Tab Content */}
        {activeTab === 'syllabus' && (
          <div>
            <div className="units-grid">
              {subject.units.map((u, uIdx) => (
                <div key={u.num} className="unit-card">
                  <div className="unit-head">
                    <div>
                      <div className="unit-num" style={{ color: subject.accent }}>
                        {u.num} • {u.hours} hrs
                      </div>
                      <h3 className="unit-title">{u.title}</h3>
                    </div>
                    <span className="weight-tag">~{u.weightage}% Marks</span>
                  </div>
                  <ul className="topic-list">
                    {u.topics.map((topic, tIdx) => {
                      const key = `${subject.id}-${uIdx}-${tIdx}`;
                      const checked = checkedTopics.includes(key);
                      return (
                        <li key={key} className={`topic-item ${checked ? 'checked' : ''}`}>
                          <label>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleTopic(key)}
                            />
                            <span>{topic}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="honesty-callout" style={{ marginTop: 20 }}>
              <strong>Exam Archive Note:</strong> {subject.examNote}
            </div>
          </div>
        )}

        {activeTab === 'papers' && (
          <div>
            {papers.length === 0 ? (
              <div className="surface-panel">
                <p style={{ color: 'var(--ink-secondary)' }}>
                  Detailed paper transcripts for this code are being expanded. Check the{' '}
                  <strong>Repeated Qs</strong> tab for analyzed historical patterns.
                </p>
              </div>
            ) : (
              papers.map((paper) => (
                <article key={paper.id} className="paper-card">
                  <div className="paper-head">
                    <div>
                      <h4>{paper.title}</h4>
                      <div className="paper-sub">
                        {paper.sourceNote} • {paper.pattern}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={onPrint}
                    >
                      <Printer size={14} />
                      <span>Save PDF</span>
                    </button>
                  </div>

                  {paper.sections.map((sec) => (
                    <div key={sec.qNo} className="paper-q-block">
                      <div className="paper-q-header">
                        <strong>
                          {sec.qNo} {sec.prompt ? `— ${sec.prompt}` : ''}
                        </strong>
                        <span>[{sec.marks}]</span>
                      </div>
                      <ul className="paper-q-list">
                        {sec.items.map((line, idx) => (
                          <li key={idx}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === 'repeated' && (
          <div className="rep-list">
            {repeated.map((item) => {
              const isPrepared = preparedIds.includes(item.id);
              return (
                <article key={item.id} className={`rep-card ${isPrepared ? 'prepared' : ''}`}>
                  <div className="rep-top">
                    <div className="rep-meta-left">
                      <span className="code-tag">{item.unit}</span>
                      <span style={{ color: 'var(--ink-muted)' }}>{item.marks}</span>
                      <span className={`tier-tag tier-${item.tier}`}>{item.type}</span>
                    </div>
                    <span className="rep-count-badge">
                      <Flame size={13} color={subject.accent} />
                      {item.count}× Asked
                    </span>
                  </div>
                  <p className="rep-question">{item.question}</p>
                  <div className="year-chips">
                    <span className="year-chips-label">Years:</span>
                    {item.years.map((yr) => (
                      <span key={yr} className={`year-chip ${yr >= 2024 ? 'recent' : ''}`}>
                        {yr}
                      </span>
                    ))}
                  </div>
                  <div className="hint-box">{item.hint}</div>
                  <div className="rep-actions" style={{ justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onTogglePrepared(item.id)}
                      style={
                        isPrepared
                          ? { borderColor: 'rgba(43,181,160,0.6)', color: '#5fd6c3' }
                          : undefined
                      }
                    >
                      <Check size={14} />
                      <span>{isPrepared ? 'Prepared' : 'Mark Prepared'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {activeTab === 'formulas' && (
          <div className="formula-grid">
            {subject.cheatSheet.map((f) => (
              <div key={f.label} className="formula-card">
                <div className="formula-label">{f.label}</div>
                <div className="formula-code" style={{ color: subject.accent }}>
                  {f.formula}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'lab' && subject.labExperiments && (
          <div className="surface-panel">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                marginBottom: 14,
              }}
            >
              Prescribed Practical Experiments — {subject.labCode} ({subject.labCredits} Cr)
            </h3>
            <ol className="paper-q-list" style={{ gap: 10 }}>
              {subject.labExperiments.map((exp, i) => (
                <li key={i}>{exp}</li>
              ))}
            </ol>
          </div>
        )}

        {/* Reference Textbooks */}
        <div className="books-row">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <BookMarked size={14} /> Official References:
          </span>
          {subject.textbooks.map((book) => (
            <span key={book} className="book-chip">
              {book}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
