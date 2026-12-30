import { useState } from 'react';
import { Menu, Search, X, Printer } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'matrix', label: '10-Yr Matrix' },
  { id: 'repeated', label: 'Repeated Qs' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'mcq', label: 'MCQ Quiz' },
];

export default function Navbar({ scrolled, activeSection, onOpenSearch, onPrint }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#top" className="brand" id="nav-brand-link">
            <span className="brand-mark">III</span>
            <span>BEU·CSE</span>
            <span className="brand-sub">2015–2025 ARCHIVE</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                id={`nav-link-${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              id="nav-search-btn"
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search syllabus, papers, and repeated questions"
            >
              <Search size={14} />
              <span>Search</span>
            </button>

            <button
              type="button"
              id="nav-print-btn"
              className="icon-btn"
              onClick={onPrint}
              aria-label="Print or save study sheet as PDF"
              title="Print / Save PDF"
            >
              <Printer size={14} />
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {drawerOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" onClick={() => handleNav(item.id)}>
              <span>{item.label}</span>
              <span style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                →
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onOpenSearch();
            }}
          >
            <span>Search Archive</span>
            <Search size={15} />
          </button>
        </div>
      )}
    </>
  );
}
