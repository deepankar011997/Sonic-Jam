import { SectionShell } from '../SectionShell';
import { M3Surface } from '../m3/M3Surface';
import { MaterialSymbol } from '../m3/MaterialSymbol';
import { MotionStagger, MotionStaggerItem } from '../MotionStagger';

const examples = [
  { title: 'Netflix "Ta-Dum"', description: 'Instant brand recognition worldwide' },
  { title: 'McDonald\'s "Ba Da Ba Ba Ba"', description: 'Audio logo for fast food chain' },
  { title: 'Intel chime', description: 'Technological association and quality' },
  { title: 'T-Mobile jingle', description: 'Magenta brand sound identity' },
];

export function Section2_Fundamentals_Branding() {
  return (
    <SectionShell title="Principle 2: Branding">
      <M3Surface variant="tonal" className="mb-8">
        <h2 className="mb-3 flex items-center justify-center gap-2 text-2xl font-semibold">
          <MaterialSymbol name="branding_watermark" size={28} />
          Sonic Identity
        </h2>
        <p className="text-center text-m3-on-primary-container/95">
          A distinctive sonic identity makes your product memorable and recognizable, just like visual branding creates brand recall.
        </p>
      </M3Surface>

      <M3Surface variant="default" className="mb-8 border-l-4 border-l-m3-secondary">
        <h3 className="mb-3 text-lg font-semibold">Why It Matters</h3>
        <ul className="space-y-2 text-m3-on-surface">
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-secondary" />
            <span>Creates instant brand recognition across touchpoints</span>
          </li>
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-secondary" />
            <span>Emotional connection with users through sound</span>
          </li>
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-secondary" />
            <span>Differentiates from competitors in the market</span>
          </li>
        </ul>
      </M3Surface>

      <h3 className="mb-4 text-xl font-semibold">Famous Examples</h3>
      <MotionStagger as="div" className="mb-8 grid gap-4">
        {examples.map((example, index) => (
          <MotionStaggerItem key={index}>
            <M3Surface variant="default">
              <div className="flex items-center gap-3">
                <MaterialSymbol name="volume_up" size={24} className="text-m3-secondary" />
                <div>
                  <h4 className="font-semibold">{example.title}</h4>
                  <p className="text-sm text-m3-on-surface-variant">{example.description}</p>
                </div>
              </div>
            </M3Surface>
          </MotionStaggerItem>
        ))}
      </MotionStagger>

      <M3Surface variant="default" className="border-m3-tertiary bg-m3-tertiary-container/30">
        <div className="flex items-center gap-3">
          <MaterialSymbol name="tips_and_updates" size={24} className="text-m3-secondary" />
          <p className="text-sm text-m3-on-surface">
            <strong>Design Tip:</strong> Your sonic identity should be consistent across all platforms and touchpoints - web, mobile, apps, and even physical spaces.
          </p>
        </div>
      </M3Surface>
    </SectionShell>
  );
}
