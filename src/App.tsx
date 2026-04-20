import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ProgressBar } from './components/ProgressBar';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { AgendaSection } from './components/sections/AgendaSection';
import { Section1_Icebreaker } from './components/Section1_Icebreaker';
import { Section2_Fundamentals_Overview } from './components/sections/Section2_Fundamentals_Overview';
import { Section2_Fundamentals_Feedback } from './components/sections/Section2_Fundamentals_Feedback';
import { Section2_Fundamentals_Branding } from './components/sections/Section2_Fundamentals_Branding';
import { Section2_Fundamentals_Guidance } from './components/sections/Section2_Fundamentals_Guidance';
import { Section2_Fundamentals_Emotion } from './components/sections/Section2_Fundamentals_Emotion';
import { Section3_SonicAudit } from './components/Section3_SonicAudit';
import { Section4_CreativeChallenge } from './components/Section4_CreativeChallenge';
import { Section5_ShareBack } from './components/Section5_ShareBack';
import { Section6_Resources } from './components/Section6_Resources';

const sections = [
  { component: HeroSection, title: 'Welcome' },
  { component: AgendaSection, title: 'Agenda' },
  { component: Section1_Icebreaker, title: 'Icebreaker' },
  { component: Section2_Fundamentals_Overview, title: 'Fundamentals' },
  { component: Section2_Fundamentals_Feedback, title: 'Feedback' },
  { component: Section2_Fundamentals_Branding, title: 'Branding' },
  { component: Section2_Fundamentals_Guidance, title: 'Guidance' },
  { component: Section2_Fundamentals_Emotion, title: 'Emotion' },
  { component: Section3_SonicAudit, title: 'Sonic Audit' },
  { component: Section4_CreativeChallenge, title: 'Creative Challenge' },
  { component: Section5_ShareBack, title: 'Share-Back' },
  { component: Section6_Resources, title: 'Resources' },
];

type ColorScheme = 'system' | 'light' | 'dark';

function applyColorScheme(scheme: ColorScheme) {
  const dark =
    scheme === 'dark' ||
    (scheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionDirection, setSectionDirection] = useState(0);
  const [colorScheme, setColorScheme] = useState<ColorScheme>('system');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    applyColorScheme(colorScheme);
    if (colorScheme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = () => applyColorScheme('system');
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, [colorScheme]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentSection < sections.length - 1) {
        setSectionDirection(1);
        setCurrentSection((c) => c + 1);
      } else if (e.key === 'ArrowLeft' && currentSection > 0) {
        setSectionDirection(-1);
        setCurrentSection((c) => c - 1);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSection]);

  const CurrentSectionComponent = sections[currentSection].component;

  const sectionVariants = {
    enter: (dir: number) =>
      reduceMotion || dir === 0
        ? { opacity: 1, x: 0 }
        : { opacity: 0, x: dir > 0 ? 36 : -36 },
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: [0.2, 0, 0, 1] as const },
    },
    exit: (dir: number) =>
      reduceMotion || dir === 0
        ? { opacity: 1, x: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? -28 : 28,
            transition: { duration: 0.22, ease: [0.2, 0, 0, 1] as const },
          },
  };

  const cycleScheme = () => {
    setColorScheme((s) => (s === 'system' ? 'light' : s === 'light' ? 'dark' : 'system'));
  };

  const goNext = () => {
    if (currentSection >= sections.length - 1) return;
    setSectionDirection(1);
    setCurrentSection((c) => c + 1);
  };

  const goPrev = () => {
    if (currentSection <= 0) return;
    setSectionDirection(-1);
    setCurrentSection((c) => c - 1);
  };

  return (
    <div className="min-h-screen bg-m3-surface pb-24 text-m3-on-surface">
      <ProgressBar current={currentSection} total={sections.length} />

      <main className="pt-0.5">
        <AnimatePresence mode="wait" custom={sectionDirection}>
          <motion.div
            key={currentSection}
            custom={sectionDirection}
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <CurrentSectionComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation
        currentSection={currentSection}
        totalSections={sections.length}
        colorScheme={colorScheme}
        onCycleColorScheme={cycleScheme}
        onPrevious={goPrev}
        onNext={goNext}
      />
    </div>
  );
}

export default App;
