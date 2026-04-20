import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AudioPlayer } from './AudioPlayer';
import { SectionShell } from './SectionShell';
import { M3Surface } from './m3/M3Surface';
import { M3FilledButton, M3OutlinedButton } from './m3/M3Buttons';
import { MotionStagger, MotionStaggerItem } from './MotionStagger';
import { MaterialSymbol } from './m3/MaterialSymbol';

export function Section2_Fundamentals() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const reduceMotion = useReducedMotion();
  const slides = [
    {
      title: 'Feedback',
      description: 'Confirming user actions through sound',
      points: [
        'Send button click - confirmation that message is sent',
        'Delete action - finality and weight',
        'Success state - celebration and completion',
        'Examples: Email sent, file uploaded, form submitted',
      ],
    },
    {
      title: 'Branding',
      description: 'Creating a recognizable sonic identity',
      points: [
        "Netflix 'Ta-Dum' - instant brand recognition",
        "McDonald's 'Ba Da Ba Ba Ba' - audio logo",
        'Intel sound - technological association',
        'Consistent sounds across all touchpoints',
      ],
    },
    {
      title: 'Guidance',
      description: 'Directing attention without visual cues',
      points: [
        'Notification sounds - draw attention to important info',
        'Alert tones - urgency and priority',
        'Navigation feedback - spatial awareness',
        'Error sounds - indicate problems without looking',
      ],
    },
    {
      title: 'Emotion',
      description: 'Setting tone and creating delight',
      points: [
        'Gamification sounds - achievement and reward',
        'Ambient sounds - mood and atmosphere',
        'Transition sounds - smooth experience flow',
        'Delightful micro-interactions - joy and surprise',
      ],
    },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slideMotion = {
    enter: reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 },
    center: { opacity: 1, x: 0, transition: { duration: 0.28, ease: [0.2, 0, 0, 1] as const } },
    exit: reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16, transition: { duration: 0.2 } },
  };

  return (
    <SectionShell title="The Fundamentals: Why Sound Matters">
      <M3Surface variant="raised" padding="none" className="overflow-hidden shadow-m3-2">
        <div className="p-6 md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2.5 rounded-full transition-all duration-[var(--md-sys-motion-duration-short)] ${
                    i === currentSlide ? 'w-8 bg-m3-primary' : 'w-2.5 bg-m3-outline-variant hover:bg-m3-outline'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === currentSlide ? 'step' : undefined}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-m3-on-surface-variant">
              Slide {currentSlide + 1} of {slides.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial="enter"
              animate="center"
              exit="exit"
              variants={slideMotion}
            >
              <h2 className="mb-2 text-3xl font-bold text-m3-primary md:text-4xl">
                {slides[currentSlide].title}
              </h2>
              <p className="mb-8 text-xl text-m3-on-surface-variant">{slides[currentSlide].description}</p>

              <MotionStagger as="ul" className="mb-8 space-y-4">
                {slides[currentSlide].points.map((point) => (
                  <MotionStaggerItem as="li" key={point} className="flex items-start gap-3 text-lg text-m3-on-surface">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-m3-primary" />
                    <span>{point}</span>
                  </MotionStaggerItem>
                ))}
              </MotionStagger>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap gap-3">
            <M3OutlinedButton type="button" onClick={prevSlide} className="gap-2">
              <ChevronLeft size={20} />
              Previous
            </M3OutlinedButton>
            <M3FilledButton type="button" onClick={nextSlide} className="gap-2">
              Next
              <ChevronRight size={20} />
            </M3FilledButton>
          </div>
        </div>

        <div className="border-t border-m3-outline-variant bg-m3-surface-container px-6 py-6 md:px-8">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-m3-on-surface">
            <MaterialSymbol name="audio_file" size={24} />
            Example sounds
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <AudioPlayer src="/sounds/success.wav" label="Success Sound" />
            <AudioPlayer src="/sounds/notification.wav" label="Notification" />
          </div>
        </div>
      </M3Surface>
    </SectionShell>
  );
}
