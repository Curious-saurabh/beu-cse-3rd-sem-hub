import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchModal({ open, onClose, subjects, repeated, onJump }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];

    subjects.forEach((s) => {
      if (
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.overview.toLowerCase().includes(q)
      ) {
        out.push({
          id: `sub-${s.id}`,
          kind: `Subject • ${s.code}`,
          title: s.title,
          sub: `${s.credits} Cr • ${s.archiveSpan}`,
          target: `subject-${s.id}`,
        });
      }

      if (q) {
        s.units.forEach((u) => {
          u.topics.forEach((t) => {
            if (t.toLowerCase().includes(q) || u.title.toLowerCase().includes(q)) {
              out.push({
                id: `top-${s.id}-${u.num}-${t.slice(0, 12)}`,
                kind: `${s.shortName} • ${u.num}`,
                title: t,
                sub: u.title,
                target: `subject-${s.id}`,
              });
            }
          });
        });

        s.cheatSheet.forEach((f) => {
          if (f.label.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q)) {
            out.push({
              id: `frm-${s.id}-${f.label}`,
              kind: `Formula • ${s.shortName}`,
              title: f.label,
              sub: f.formula,
              target: `subject-${s.id}`,
            });
          }
        });
      }
    });

    if (q) {
      repeated.forEach((r) => {
        if (
          r.question.toLowerCase().includes(q) ||
          r.hint.toLowerCase().includes(q) ||
          r.years.join(' ').includes(q)
        ) {
          out.push({
            id: r.id,
            kind: `Repeated ${r.count}× • ${r.code}`,
            title: r.question,
            sub: `Years: ${r.years.join(', ')}`,
            target: 'repeated',
          });
        }
      });
    }

    return out.slice(0, 24);
  }, [query, subjects, repeated]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global archive search"
      onClick={onClose}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-input-wrap">
          <Search size={18} color="#A2ADB8" />
          <input
            ref={inputRef}
            type="text"
            className="modal-input"
            placeholder="Search AVL tree, Banker's, 105304, Lagrange, 2025, R-2R..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            <X size={18} color="#A2ADB8" />
          </button>
        </div>

        <div className="modal-results">
          {results.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
              No matching topics or questions found for “{query}”.
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                className="search-result-item"
                onClick={() => {
                  onClose();
                  onJump(r.target);
                }}
              >
                <div className="search-result-kind">{r.kind}</div>
                <div className="search-result-title">{r.title}</div>
                <div className="search-result-sub">{r.sub}</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
