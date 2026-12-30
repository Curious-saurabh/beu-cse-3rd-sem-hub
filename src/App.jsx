import { useEffect, useMemo, useState } from 'react';
import ThreeScene from './components/ThreeScene';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ActionLaunchpad from './components/ActionLaunchpad';
import YearMatrixSection from './components/YearMatrixSection';
import RepeatedEngine from './components/RepeatedEngine';
import SubjectChapter from './components/SubjectChapter';
import McqTrainer from './components/McqTrainer';
import SearchModal from './components/SearchModal';
import Footer from './components/Footer';

import { NEW_SUBJECTS, INTERNSHIP_INFO } from './data/subjectsNew';
import { LEGACY_SUBJECTS } from './data/subjectsLegacy';
import { PYQ_PAPERS } from './data/pyqPapers';
import { REPEATED_QUESTIONS } from './data/repeatedQuestions';
import { MCQ_BANK } from './data/mcqs';

const STORAGE_TOPICS = 'beu_cse3_topics_v1';
const STORAGE_PREPARED = 'beu_cse3_prepared_v1';

const ALL_SUBJECTS = [...NEW_SUBJECTS, ...LEGACY_SUBJECTS];

const readLocalArray = (key) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export default function App() {
  const [track, setTrack] = useState('all'); // 'all' | 'new' | 'legacy'
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [sceneAccent, setSceneAccent] = useState('#2BB5A0');
  const [searchOpen, setSearchOpen] = useState(false);

  const [checkedTopics, setCheckedTopics] = useState(() => readLocalArray(STORAGE_TOPICS));
  const [preparedIds, setPreparedIds] = useState(() => readLocalArray(STORAGE_PREPARED));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TOPICS, JSON.stringify(checkedTopics));
    } catch {
      // ignore quota errors
    }
  }, [checkedTopics]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREPARED, JSON.stringify(preparedIds));
    } catch {
      // ignore quota errors
    }
  }, [preparedIds]);

  const visibleSubjects = useMemo(() => {
    if (track === 'new') return NEW_SUBJECTS;
    if (track === 'legacy') return LEGACY_SUBJECTS;
    return ALL_SUBJECTS;
  }, [track]);

  const totalTopics = useMemo(
    () =>
      visibleSubjects.reduce(
        (sum, s) => sum + s.units.reduce((uSum, u) => uSum + u.topics.length, 0),
        0
      ),
    [visibleSubjects]
  );

  const visibleCheckedCount = useMemo(() => {
    const allowed = new Set(visibleSubjects.map((s) => s.id));
    return checkedTopics.filter((key) => allowed.has(key.split('-')[0])).length;
  }, [checkedTopics, visibleSubjects]);

  const visibleRepeatedCount = useMemo(() => {
    const allowed = new Set(visibleSubjects.map((s) => s.id));
    return REPEATED_QUESTIONS.filter((q) => allowed.has(q.subjectId)).length;
  }, [visibleSubjects]);

  const visiblePreparedCount = useMemo(() => {
    const allowedIds = new Set(
      REPEATED_QUESTIONS.filter((q) => visibleSubjects.some((s) => s.id === q.subjectId)).map(
        (q) => q.id
      )
    );
    return preparedIds.filter((id) => allowedIds.has(id)).length;
  }, [preparedIds, visibleSubjects]);

  // Global keyboard shortcut for instant search ('/' or Cmd/Ctrl+K)
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll progress bar & navbar elevation
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (y / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal observer & subject accent morphing
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const chapterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const accent = entry.target.getAttribute('data-subject-accent');
            if (accent) setSceneAccent(accent);
            const id = entry.target.id;
            if (id) {
              setActiveSection(id.startsWith('subject-') ? 'subjects' : id);
            }
          }
        });
      },
      { threshold: 0.25 }
    );

    document
      .querySelectorAll('section[id]')
      .forEach((sec) => chapterObs.observe(sec));

    return () => {
      revealObs.disconnect();
      chapterObs.disconnect();
    };
  }, [track]);

  const handleToggleTopic = (key) => {
    setCheckedTopics((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleTogglePrepared = (id) => {
    setPreparedIds((prev) =>
      prev.includes(id) ? prev.filter((k) => k !== id) : [...prev, id]
    );
  };

  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrint = () => {
    window.print();
  };

  const marqueeItems = [
    '2015 DISCRETE MATH',
    '2016 ALGEBRA & GRAPHS',
    '2018 AKU ARCHIVE',
    '2019 DSA & DMGT',
    '2020 PANDEMIC PAPERS',
    '2022 BEU TRANSITION',
    '2023 OS & SCHEDULING',
    '2024 C++ & MATH-III',
    '2025 NEW SYLLABUS 10530x',
  ];

  const railItems = [
    { id: 'top', label: 'Top' },
    { id: 'matrix', label: '10-Yr Matrix' },
    { id: 'repeated', label: 'Repeated Qs' },
    ...visibleSubjects.slice(0, 7).map((s) => ({ id: `subject-${s.id}`, label: s.shortName })),
    { id: 'mcq', label: 'MCQ Quiz' },
  ];

  return (
    <>
      <ThreeScene accentColor={sceneAccent} />
      <div className="scroll-progress-rail" style={{ width: `${scrollPct}%` }} />

      <div className="app-shell">
        <Navbar
          scrolled={scrolled}
          activeSection={activeSection}
          onOpenSearch={() => setSearchOpen(true)}
          onPrint={handlePrint}
        />

        {/* Desktop Floating Chapter Indicator */}
        <aside className="chapter-rail" aria-label="Chapter scroll rail">
          {railItems.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`rail-dot-btn ${activeSection === r.id ? 'active' : ''}`}
              onClick={() => handleJump(r.id)}
              title={r.label}
            >
              <span className="label">{r.label}</span>
              <span className="rail-dot" />
            </button>
          ))}
        </aside>

        <main>
          <Hero
            track={track}
            onTrackChange={setTrack}
            totalSubjects={visibleSubjects.length}
            totalTopics={totalTopics}
            checkedCount={visibleCheckedCount}
            preparedCount={visiblePreparedCount}
            totalRepeated={visibleRepeatedCount}
            onJump={handleJump}
          />

          {/* Kinetic 10-Year Scroll Marquee */}
          <div className="marquee-strip" aria-hidden="true">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((txt, i) => (
                <span key={i} className="marquee-item">
                  <strong>{txt}</strong>
                  <span className="marquee-sep">✦</span>
                </span>
              ))}
            </div>
          </div>

          <ActionLaunchpad
            onJump={handleJump}
            onOpenSearch={() => setSearchOpen(true)}
          />

          <YearMatrixSection
            subjects={visibleSubjects}
            onJumpToSubject={(id) => handleJump(`subject-${id}`)}
          />

          <RepeatedEngine
            questions={REPEATED_QUESTIONS}
            subjects={visibleSubjects}
            preparedIds={preparedIds}
            onTogglePrepared={handleTogglePrepared}
          />

          {/* Scrollable Subject-by-Subject Encyclopedia */}
          <div id="subjects">
            <div className="container" style={{ paddingTop: 48 }}>
              <div className="section-header reveal" style={{ marginBottom: 12 }}>
                <div className="eyebrow">Keep Scrolling • Complete Subject Encyclopedia</div>
                <h2 className="section-title">
                  {track === 'new'
                    ? 'BEU New Syllabus (2024–28) Chapters'
                    : track === 'legacy'
                    ? 'Legacy AKU / BEU (2015–24) Chapters'
                    : 'Every CSE 3rd Sem Subject, Unfolded'}
                </h2>
                <p className="section-desc">
                  Each chapter below bundles verified unit checklists, full 70-mark exam paper
                  transcripts, repeated year tags, formula cheat sheets, and lab experiments — all
                  accessible simply by scrolling.
                </p>
              </div>
            </div>

            {visibleSubjects.map((sub) => (
              <SubjectChapter
                key={sub.id}
                subject={sub}
                papers={PYQ_PAPERS.filter((p) => p.subjectId === sub.id)}
                repeated={REPEATED_QUESTIONS.filter((r) => r.subjectId === sub.id)}
                checkedTopics={checkedTopics}
                onToggleTopic={handleToggleTopic}
                preparedIds={preparedIds}
                onTogglePrepared={handleTogglePrepared}
                onPrint={handlePrint}
              />
            ))}

            {track !== 'legacy' && (
              <section className="section" style={{ paddingTop: 48, paddingBottom: 48 }}>
                <div className="container">
                  <div className="surface-panel reveal" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: 6 }}>
                        Mandatory Field Component • Code {INTERNSHIP_INFO.code}
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: 4 }}>
                        {INTERNSHIP_INFO.title} — {INTERNSHIP_INFO.credits} Credits
                      </h3>
                      <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                        {INTERNSHIP_INFO.notes}
                      </p>
                    </div>
                    <span className="chapter-badge" style={{ borderColor: 'var(--accent-teal)', color: 'var(--accent-teal)' }}>
                      Total New Sem-III Credits: 25
                    </span>
                  </div>
                </div>
              </section>
            )}
          </div>

          <McqTrainer mcqs={MCQ_BANK} />
        </main>

        <Footer
          subjects={visibleSubjects}
          onJump={handleJump}
          onPrint={handlePrint}
        />
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        subjects={ALL_SUBJECTS}
        repeated={REPEATED_QUESTIONS}
        onJump={handleJump}
      />
    </>
  );
}
