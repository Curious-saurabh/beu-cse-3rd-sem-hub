import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Flame, Lightbulb } from 'lucide-react';

export default function RepeatedEngine({
  questions,
  subjects,
  preparedIds,
  onTogglePrepared,
}) {
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [minCount, setMinCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const visibleSubjects = useMemo(
    () => subjects.map((s) => ({ id: s.id, label: `${s.shortName} (${s.code})` })),
    [subjects]
  );

  const subjectIds = useMemo(() => new Set(subjects.map((s) => s.id)), [subjects]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questions
      .filter((item) => subjectIds.has(item.subjectId))
      .filter((item) => subjectFilter === 'all' || item.subjectId === subjectFilter)
      .filter((item) => item.count >= minCount)
      .filter((item) => {
        if (!q) return true;
        return (
          item.question.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q) ||
          item.unit.toLowerCase().includes(q) ||
          item.years.join(' ').includes(q)
        );
      })
      .sort((a, b) => b.count - a.count || Math.max(...b.years) - Math.max(...a.years));
  }, [questions, subjectIds, subjectFilter, minCount, searchQuery]);

  const tierLabel = (tier) => {
    if (tier === 'guaranteed') return 'Guaranteed VVI';
    if (tier === 'high') return 'High Frequency';
    return 'Rising Trend';
  };

  return (
    <section id="repeated" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div className="eyebrow">Repetition Intelligence • 2015–2025</div>
          <h2 className="section-title">Most Repeated Questions &amp; Exact Years</h2>
          <p className="section-desc">
            Every high-yield BEU topic ranked by how many times it appeared across the last decade,
            stamped with the exact exam years. Expand any card for its step-by-step answer blueprint
            and tick off what you have prepared.
          </p>
        </div>

        <div className="filter-bar reveal reveal-delay-1">
          <select
            id="rep-subject-filter"
            className="filter-select"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter repeated questions by subject"
          >
            <option value="all">All Visible Subjects</option>
            {visibleSubjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <input
            id="rep-search-input"
            type="search"
            className="filter-input"
            placeholder="Search keyword, topic, unit, or year (e.g. AVL, 2025, Banker)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="filter-pills" role="group" aria-label="Minimum repetition filter">
            {[
              { val: 0, label: 'All' },
              { val: 3, label: '3×+' },
              { val: 5, label: '5×+' },
              { val: 6, label: '6×+ VVI' },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                className={`pill-btn ${minCount === p.val ? 'active' : ''}`}
                onClick={() => setMinCount(p.val)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.76rem',
            color: 'var(--ink-muted)',
            marginBottom: 16,
          }}
        >
          Showing {filtered.length} analyzed repetition patterns
        </div>

        <div className="rep-list">
          {filtered.map((item) => {
            const isPrepared = preparedIds.includes(item.id);
            const isOpen = expandedId === item.id;
            return (
              <article
                key={item.id}
                className={`rep-card ${isPrepared ? 'prepared' : ''}`}
              >
                <div className="rep-top">
                  <div className="rep-meta-left">
                    <span className="code-tag">{item.code}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{item.unit}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{item.marks}</span>
                    <span className={`tier-tag tier-${item.tier}`}>{tierLabel(item.tier)}</span>
                  </div>
                  <span className="rep-count-badge">
                    <Flame size={13} color={item.count >= 5 ? '#E85D2F' : '#D9A441'} />
                    {item.count}× Asked
                  </span>
                </div>

                <p className="rep-question">{item.question}</p>

                <div className="year-chips">
                  <span className="year-chips-label">Repeated:</span>
                  {item.years.map((yr) => (
                    <span
                      key={yr}
                      className={`year-chip ${yr >= 2024 ? 'recent' : ''}`}
                    >
                      {yr}
                    </span>
                  ))}
                </div>

                {isOpen && (
                  <div className="hint-box">
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--accent-teal)',
                        marginBottom: 6,
                      }}
                    >
                      <Lightbulb size={13} /> Answer Blueprint / Key Scoring Steps
                    </div>
                    <div>{item.hint}</div>
                  </div>
                )}

                <div className="rep-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    <span>{isOpen ? 'Hide Blueprint' : 'Answer Blueprint'}</span>
                  </button>

                  <button
                    type="button"
                    className={`btn btn-sm ${isPrepared ? 'btn-secondary' : 'btn-ghost'}`}
                    style={
                      isPrepared
                        ? { borderColor: 'rgba(43,181,160,0.6)', color: '#5fd6c3' }
                        : undefined
                    }
                    onClick={() => onTogglePrepared(item.id)}
                  >
                    <Check size={14} />
                    <span>{isPrepared ? 'Prepared' : 'Mark Prepared'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
