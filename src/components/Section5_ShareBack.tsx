import { motion } from 'framer-motion';
import { SectionShell } from './SectionShell';
import { M3Surface } from './m3/M3Surface';
import { MotionStagger, MotionStaggerItem } from './MotionStagger';

export function Section5_ShareBack() {
  const takeaways = [
    {
      title: 'Sound is functional',
      description: 'It confirms actions, provides guidance, and helps users navigate interfaces without visual cues.',
    },
    {
      title: 'Sound is emotional',
      description: 'It sets the tone, creates delight, and influences how users feel about your product.',
    },
    {
      title: 'Sound is branding',
      description: 'A distinctive sonic identity makes your product memorable and recognizable.',
    },
    {
      title: 'Sound is intentional',
      description: 'Every sound should have a purpose. Good sound design is invisible; bad sound design is annoying.',
    },
  ];

  return (
    <SectionShell title="Share-Back & Wrap Up">
      <div className="mb-8">
        <h2 className="mb-6 text-center text-3xl font-bold text-m3-on-surface">Key takeaways</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {takeaways.map((takeaway, index) => (
            <motion.div
              key={takeaway.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.06, duration: 0.3, ease: [0.2, 0, 0, 1] as const }}
            >
              <M3Surface variant="raised" className="h-full transition-shadow duration-[var(--md-sys-motion-duration-short)] hover:shadow-m3-3">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-m3-primary text-sm font-bold text-m3-on-primary">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-m3-on-surface">{takeaway.title}</h3>
                </div>
                <p className="text-m3-on-surface-variant">{takeaway.description}</p>
              </M3Surface>
            </motion.div>
          ))}
        </div>
      </div>

      <MotionStagger>
        <MotionStaggerItem>
          <M3Surface variant="default" className="bg-m3-tertiary-container/30 text-center">
            <h2 className="mb-4 text-3xl font-bold text-m3-on-tertiary-container">Thank you</h2>
            <p className="text-lg text-m3-on-surface">
              Sound is not decoration — it is a core part of the user experience.
            </p>
          </M3Surface>
        </MotionStaggerItem>
      </MotionStagger>
    </SectionShell>
  );
}
