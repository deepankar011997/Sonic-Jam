import { ExternalLink, BookOpen, Headphones, Video } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionShell } from './SectionShell';
import { M3Surface } from './m3/M3Surface';
import { MotionStagger, MotionStaggerItem } from './MotionStagger';
import { MaterialSymbol } from './m3/MaterialSymbol';

export function Section6_Resources() {
  const resources = {
    articles: [
      {
        title: 'The Sound of UI: Why Audio Matters in Design',
        url: 'https://www.nngroup.com/articles/sound-ui/',
        description: "Nielsen Norman Group's research on sound in user interfaces",
      },
      {
        title: 'Designing Sound for Products',
        url: 'https://medium.com/google-design/designing-sound-for-products-3b8c5e5e5e5e',
        description: "Google's approach to product sound design",
      },
      {
        title: 'The Psychology of Sound in UX',
        url: 'https://uxdesign.cc/the-psychology-of-sound-in-ux-5a5a5a5a5a5a',
        description: 'How sound affects user behavior and emotion',
      },
    ],
    soundLibraries: [
      {
        title: 'Freesound',
        url: 'https://freesound.org/',
        description: 'Collaborative database of creative commons licensed sounds',
      },
      {
        title: 'ZapSplat',
        url: 'https://www.zapsplat.com/',
        description: 'Free sound effects and royalty free music',
      },
      {
        title: 'Adobe Audition',
        url: 'https://www.adobe.com/products/audition.html',
        description: 'Professional audio editing software',
      },
    ],
    talks: [
      {
        title: 'The Sound of Design - AIGA',
        url: 'https://www.youtube.com/watch?v=example1',
        description: 'Talk on the importance of sound in branding',
      },
      {
        title: 'UX Sound Design Principles',
        url: 'https://www.youtube.com/watch?v=example2',
        description: 'Core principles for designing effective UI sounds',
      },
      {
        title: 'Sonic Branding Masterclass',
        url: 'https://www.youtube.com/watch?v=example3',
        description: 'Creating memorable audio identities',
      },
    ],
  };

  return (
    <SectionShell title="Q&A and Resources">
      <M3Surface variant="tonal" className="mb-8">
        <h2 className="mb-3 flex items-center gap-2 text-2xl font-semibold">
          <MaterialSymbol name="live_help" size={28} />
          Questions & discussion
        </h2>
        <p className="text-m3-on-primary-container/95">
          Any questions about sound design, the workshop activities, or how to implement sound in your projects?
        </p>
      </M3Surface>

      <div className="space-y-10">
        <section>
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-m3-on-surface">
            <BookOpen size={26} className="text-m3-primary" aria-hidden />
            Articles
          </h2>
          <MotionStagger className="grid gap-4">
            {resources.articles.map((resource) => (
              <MotionStaggerItem key={resource.url}>
                <ResourceCard {...resource} />
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-m3-on-surface">
            <Headphones size={26} className="text-m3-primary" aria-hidden />
            Sound libraries & tools
          </h2>
          <MotionStagger className="grid gap-4">
            {resources.soundLibraries.map((resource) => (
              <MotionStaggerItem key={resource.url}>
                <ResourceCard {...resource} />
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-m3-on-surface">
            <Video size={26} className="text-m3-primary" aria-hidden />
            Talks & videos
          </h2>
          <MotionStagger className="grid gap-4">
            {resources.talks.map((resource) => (
              <MotionStaggerItem key={resource.url}>
                <ResourceCard {...resource} />
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </section>
      </div>

      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] as const }}
      >
        <M3Surface variant="default" className="bg-m3-tertiary-container/30 text-center">
          <h2 className="mb-3 text-2xl font-bold text-m3-on-tertiary-container">Keep learning</h2>
          <p className="text-m3-on-surface">
            Sound design is a rapidly evolving field. Experiment, listen carefully, and always design with the user in
            mind.
          </p>
        </M3Surface>
      </motion.div>
    </SectionShell>
  );
}

function ResourceCard({ title, url, description }: { title: string; url: string; description: string }) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.995 }}
      className="block rounded-m3-lg border border-m3-outline-variant bg-m3-surface-container p-5 shadow-m3-1 transition-colors duration-[var(--md-sys-motion-duration-short)] hover:border-m3-primary hover:shadow-m3-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="mb-1 text-lg font-semibold text-m3-on-surface">{title}</h3>
          <p className="text-sm text-m3-on-surface-variant">{description}</p>
        </div>
        <ExternalLink size={20} className="mt-1 shrink-0 text-m3-on-surface-variant" aria-hidden />
      </div>
    </motion.a>
  );
}
