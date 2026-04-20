import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer } from './Timer';
import { SectionShell } from './SectionShell';
import { M3Surface } from './m3/M3Surface';
import { FilterChip } from './m3/FilterChip';
import { MotionStagger, MotionStaggerItem } from './MotionStagger';
import { MaterialSymbol } from './m3/MaterialSymbol';
import { m3FieldClass } from '../lib/m3FieldClass';

export function Section3_SonicAudit() {
  const [selectedApp, setSelectedApp] = useState('instagram');
  const [auditData, setAuditData] = useState({
    feedback: '',
    notification: '',
    branding: '',
    critique: '',
  });

  const apps = [
    { id: 'instagram', name: 'Instagram' },
    { id: 'google-maps', name: 'Google Maps' },
    { id: 'banking', name: 'Mobile Banking App' },
    { id: 'spotify', name: 'Spotify' },
    { id: 'slack', name: 'Slack' },
    { id: 'other', name: 'Other (specify below)' },
  ];

  const critiqueQs = [
    'Is the sound effective?',
    'Is it annoying or pleasant?',
    'Does it match the brand?',
    'Does it provide feedback?',
    'Does it evoke the right emotion?',
  ];

  const tips = ['Listen carefully to each sound', 'Consider the context of use', "Think about the user's emotional state"];

  return (
    <SectionShell title="Deconstruct the App">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <M3Surface variant="tonal">
            <h2 className="mb-3 flex items-center gap-2 text-2xl font-semibold">
              <MaterialSymbol name="graphic_eq" size={28} />
              Activity: Sonic Audit
            </h2>
            <p className="text-m3-on-primary-container/95">
              Choose an app your group uses regularly. Perform a &quot;sonic audit&quot; by identifying all sounds,
              categorizing them, and critiquing their effectiveness.
            </p>
          </M3Surface>

          <M3Surface>
            <p className="mb-3 text-sm font-medium uppercase tracking-wide text-m3-on-surface-variant">
              Select your app
            </p>
            <div className="flex flex-wrap gap-2">
              {apps.map((app) => (
                <FilterChip key={app.id} selected={selectedApp === app.id} onClick={() => setSelectedApp(app.id)}>
                  {app.name}
                </FilterChip>
              ))}
            </div>
            <AnimatePresence initial={false}>
              {selectedApp === 'other' ? (
                <motion.p
                  key="other-hint"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden text-sm text-m3-on-surface-variant"
                >
                  Name the app in your audit notes below.
                </motion.p>
              ) : null}
            </AnimatePresence>
          </M3Surface>

          <M3Surface>
            <h3 className="mb-4 text-xl font-semibold text-m3-on-surface">1. Identify and categorize sounds</h3>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">
                  Feedback sounds (confirming actions)
                </label>
                <textarea
                  value={auditData.feedback}
                  onChange={(e) => setAuditData({ ...auditData, feedback: e.target.value })}
                  placeholder="e.g., like button sound, comment posted sound..."
                  className={`${m3FieldClass} h-24 resize-none`}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">
                  Notification sounds (alerts and updates)
                </label>
                <textarea
                  value={auditData.notification}
                  onChange={(e) => setAuditData({ ...auditData, notification: e.target.value })}
                  placeholder="e.g., new message, new follower, story view..."
                  className={`${m3FieldClass} h-24 resize-none`}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-m3-on-surface-variant">
                  Branding sounds (sonic identity)
                </label>
                <textarea
                  value={auditData.branding}
                  onChange={(e) => setAuditData({ ...auditData, branding: e.target.value })}
                  placeholder="e.g., app open sound, logo animation sound..."
                  className={`${m3FieldClass} h-24 resize-none`}
                />
              </div>
            </div>
          </M3Surface>

          <M3Surface>
            <h3 className="mb-4 text-xl font-semibold text-m3-on-surface">2. Critique using principles</h3>
            <textarea
              value={auditData.critique}
              onChange={(e) => setAuditData({ ...auditData, critique: e.target.value })}
              placeholder="Is the sound effective? Is it annoying? Does it match the brand? Consider Feedback, Branding, Guidance, and Emotion..."
              className={`${m3FieldClass} h-32 resize-none`}
            />
          </M3Surface>
        </div>

        <div className="space-y-6">
          <Timer initialMinutes={30} label="Activity timer" />

          <M3Surface variant="default" className="bg-m3-secondary-container/30">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-m3-on-secondary-container">
              <MaterialSymbol name="help" size={22} />
              Critique questions
            </h3>
            <MotionStagger as="ul" className="space-y-2 text-sm text-m3-on-surface">
              {critiqueQs.map((q) => (
                <MotionStaggerItem as="li" key={q} className="flex items-start gap-2">
                  <MaterialSymbol name="chevron_right" size={18} className="mt-0.5 shrink-0 text-m3-primary" />
                  <span>{q}</span>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </M3Surface>

          <M3Surface variant="default" className="bg-m3-tertiary-container/25">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-m3-on-tertiary-container">
              <MaterialSymbol name="tips_and_updates" size={22} />
              Tips
            </h3>
            <ul className="space-y-2 text-sm text-m3-on-surface">
              {tips.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-m3-tertiary-container" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </M3Surface>
        </div>
      </div>
    </SectionShell>
  );
}
