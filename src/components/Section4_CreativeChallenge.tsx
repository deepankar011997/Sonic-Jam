import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionShell } from './SectionShell';
import { M3Surface } from './m3/M3Surface';
import { MotionStagger, MotionStaggerItem } from './MotionStagger';
import { MaterialSymbol } from './m3/MaterialSymbol';
import { m3FieldClass } from '../lib/m3FieldClass';
import { cn } from '../lib/utils';

export function Section4_CreativeChallenge() {
  const [selectedChallenge, setSelectedChallenge] = useState<'problem' | 'missing' | null>(null);
  const [designData, setDesignData] = useState({
    problemSound: '',
    problemDescription: '',
    newSoundDescription: '',
    missingMoment: '',
    missingSoundDescription: '',
  });

  const examples = [
    '"Short, high-pitched drip"',
    '"Clean and fast"',
    '"Gentle decay"',
    '"Warm, resonant tone"',
    '"Crisp, percussive"',
    '"Soft, ambient swell"',
  ];

  const principles = [
    'Match the brand personality',
    "Consider the user's context",
    'Keep it short and memorable',
    'Evoke the right emotion',
  ];

  return (
    <SectionShell title="Design a Sound">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <M3Surface variant="tonal">
            <h2 className="mb-3 flex items-center gap-2 text-2xl font-semibold">
              <MaterialSymbol name="design_services" size={28} />
              Activity: Design a sound
            </h2>
            <p className="text-m3-on-primary-container/95">
              Choose one of the two challenges below. Design a sound using descriptive language — describe what it should
              sound like using words, not by making the actual sound.
            </p>
          </M3Surface>

          <div className="grid grid-cols-1 gap-4">
            {(
              [
                { id: 'problem' as const, title: 'A) The problem sound', desc: 'Identify an ineffective or annoying sound and design a better one' },
                { id: 'missing' as const, title: 'B) The missing sound', desc: 'Identify a moment that should have a sound but does not, and design one' },
              ] as const
            ).map((c) => (
              <motion.button
                key={c.id}
                type="button"
                layout
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedChallenge(c.id)}
                className={cn(
                  'rounded-m3-lg border-2 p-6 text-left transition-colors duration-[var(--md-sys-motion-duration-short)]',
                  selectedChallenge === c.id
                    ? 'border-m3-primary bg-m3-primary-container/50 shadow-m3-2'
                    : 'border-m3-outline-variant bg-m3-surface-container hover:border-m3-outline'
                )}
              >
                <h3 className="mb-2 text-xl font-bold text-m3-on-surface">{c.title}</h3>
                <p className="text-sm text-m3-on-surface-variant">{c.desc}</p>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedChallenge === 'problem' ? (
              <motion.div
                key="problem"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] as const }}
              >
                <M3Surface className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">What is the problem sound?</label>
                    <textarea
                      value={designData.problemSound}
                      onChange={(e) => setDesignData({ ...designData, problemSound: e.target.value })}
                      placeholder="e.g., The error sound when login fails"
                      className={`${m3FieldClass} h-20 resize-none`}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">
                      Why is it ineffective or annoying?
                    </label>
                    <textarea
                      value={designData.problemDescription}
                      onChange={(e) => setDesignData({ ...designData, problemDescription: e.target.value })}
                      placeholder="e.g., It's too loud, it sounds aggressive, it doesn't match the brand..."
                      className={`${m3FieldClass} h-24 resize-none`}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">
                      Describe your new sound design (use descriptive words)
                    </label>
                    <textarea
                      value={designData.newSoundDescription}
                      onChange={(e) => setDesignData({ ...designData, newSoundDescription: e.target.value })}
                      placeholder="e.g., A short, high-pitched 'drip' that feels clean and fast, with a gentle decay..."
                      className={`${m3FieldClass} h-32 resize-none`}
                    />
                  </div>
                </M3Surface>
              </motion.div>
            ) : null}
            {selectedChallenge === 'missing' ? (
              <motion.div
                key="missing"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] as const }}
              >
                <M3Surface className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">What moment needs a sound?</label>
                    <textarea
                      value={designData.missingMoment}
                      onChange={(e) => setDesignData({ ...designData, missingMoment: e.target.value })}
                      placeholder="e.g., When a user successfully completes a purchase"
                      className={`${m3FieldClass} h-20 resize-none`}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">
                      Describe your sound design (use descriptive words)
                    </label>
                    <textarea
                      value={designData.missingSoundDescription}
                      onChange={(e) => setDesignData({ ...designData, missingSoundDescription: e.target.value })}
                      placeholder="e.g., A satisfying 'cha-ching' sound that's playful but not cheesy..."
                      className={`${m3FieldClass} h-32 resize-none`}
                    />
                  </div>
                </M3Surface>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <M3Surface variant="default" className="bg-m3-secondary-container/30">
            <h3 className="mb-3 text-lg font-semibold text-m3-on-secondary-container">Descriptive language examples</h3>
            <MotionStagger as="ul" className="space-y-2 text-sm text-m3-on-surface">
              {examples.map((ex) => (
                <MotionStaggerItem as="li" key={ex} className="flex items-start gap-2">
                  <MaterialSymbol name="format_quote" size={18} className="mt-0.5 shrink-0 text-m3-primary" />
                  <span>{ex}</span>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </M3Surface>

          <M3Surface variant="default" className="bg-m3-tertiary-container/25">
            <h3 className="mb-3 text-lg font-semibold text-m3-on-tertiary-container">Design principles</h3>
            <MotionStagger as="ul" className="space-y-2 text-sm text-m3-on-surface">
              {principles.map((p) => (
                <MotionStaggerItem as="li" key={p} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-m3-tertiary-container" />
                  <span>{p}</span>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </M3Surface>
        </div>
      </div>
    </SectionShell>
  );
}
