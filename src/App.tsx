import { useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { FilmstripGallery } from './components/FilmstripGallery';
import { Hero } from './components/Hero';
import { PersonalCorner } from './components/PersonalCorner';
import { ResumeModal } from './components/ResumeModal';
import { SelectedWork } from './components/SelectedWork';
import { ProjectCaseStudy } from './data/portfolio';

export function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cursor, setCursor] = useState<{ x: number; y: number; label: string }>({
    x: -100,
    y: -100,
    label: '',
  });

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const label = target?.getAttribute('data-cursor') || '';
      setCursor({ x: e.clientX, y: e.clientY, label });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <>
      <div className="progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div
        className={`cur ${!selectedProject && !resumeOpen && cursor.label ? 'on' : ''}`}
        style={{ left: `${cursor.x}px`, top: `${cursor.y - 24}px` }}
        aria-hidden="true"
      >
        {cursor.label}
      </div>

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <SelectedWork onSelectProject={(p) => setSelectedProject(p)} />
        <ExperienceSection />
        <FilmstripGallery />
        <PersonalCorner />
        <FaqSection />
      </main>

      <ContactFooter onOpenResume={() => setResumeOpen(true)} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelect={(p) => setSelectedProject(p)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
