import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle, ArrowRight } from 'lucide-react';

export default function McqTrainer({ mcqs }) {
  const [filterSub, setFilterSub] = useState('all');
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const pool = useMemo(() => {
    if (filterSub === 'all') return mcqs;
    return mcqs.filter((m) => m.subjectId === filterSub);
  }, [mcqs, filterSub]);

  const current = pool[idx % pool.length];

  const handleFilter = (val) => {
    setFilterSub(val);
    setIdx(0);
    setSelected(null);
  };

  const handlePick = (optIdx) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    setScore((prev) => ({
      right: prev.right + (optIdx === current.answer ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNext = () => {
    setSelected(null);
    setIdx((prev) => (prev + 1) % pool.length);
  };

  const handleReset = () => {
    setIdx(0);
    setSelected(null);
    setScore({ right: 0, total: 0 });
  };

  if (!current) return null;

  return (
    <section id="mcq" className="section" style={{ borderTop: '1px solid var(--line-subtle)' }}>
      <div className="container">
        <div className="section-header reveal" style={{ margin: '0 auto 36px', textAlign: 'center' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            Compulsory Q.1 Practice • 14 Easy Marks
          </div>
          <h2 className="section-title">Interactive BEU MCQ Trainer</h2>
          <p className="section-desc">
            Real 2-mark objective questions drawn straight from 2024–2025 BEU Patna papers.
            Zero login, instant explanations, unlimited practice.
          </p>
        </div>

        <div className="mcq-card reveal reveal-delay-1">
          <div className="mcq-stats">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <select
                id="mcq-subject-select"
                className="filter-select"
                style={{ height: 34, fontSize: '0.78rem' }}
                value={filterSub}
                onChange={(e) => handleFilter(e.target.value)}
                aria-label="Filter MCQ subject"
              >
                <option value="all">All Subjects ({mcqs.length})</option>
                <option value="dsa">DSA (105302)</option>
                <option value="dmgt">Discrete Math (105304)</option>
                <option value="os">Operating System (105305)</option>
                <option value="java">OOP Java (105303)</option>
                <option value="de">Digital Electronics (105301)</option>
                <option value="cpp">Legacy C++ (100313)</option>
                <option value="math3">Legacy Math-III (100311)</option>
                <option value="aec">Legacy Analog Circuits (100302)</option>
              </select>
              <span>
                Question {(idx % pool.length) + 1} / {pool.length}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ color: 'var(--accent-teal)' }}>
                Score: {score.right}/{score.total}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleReset}
                title="Reset quiz score"
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              color: 'var(--accent-brass)',
              marginBottom: 10,
            }}
          >
            {current.subject} • BEU {current.year} Paper • 2 Marks
          </div>

          <h3 className="mcq-q-text">{current.q}</h3>

          <div className="mcq-options">
            {current.options.map((opt, oIdx) => {
              let cls = 'mcq-option';
              if (selected !== null) {
                if (oIdx === current.answer) cls += ' correct';
                else if (oIdx === selected) cls += ' wrong';
              }
              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={selected !== null}
                  className={cls}
                  onClick={() => handlePick(oIdx)}
                >
                  <span className="mcq-key">{String.fromCharCode(65 + oIdx)}</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {selected !== null && oIdx === current.answer && (
                    <CheckCircle2 size={17} color="#2BB5A0" />
                  )}
                  {selected === oIdx && oIdx !== current.answer && (
                    <XCircle size={17} color="#E85D2F" />
                  )}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="hint-box" style={{ marginBottom: 18 }}>
              <strong>
                {selected === current.answer ? 'Correct! ' : 'Review: '}
              </strong>
              {current.explanation}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" id="mcq-next-btn" className="btn btn-primary btn-sm" onClick={handleNext}>
              <span>Next Question</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
