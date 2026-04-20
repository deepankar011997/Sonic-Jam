import { SectionShell } from '../SectionShell';
import { M3Surface } from '../m3/M3Surface';
import { MaterialSymbol } from '../m3/MaterialSymbol';
import { MotionStagger, MotionStaggerItem } from '../MotionStagger';

const examples = [
  { title: 'Notification sounds', description: 'Draw attention to important information' },
  { title: 'Alert tones', description: 'Indicate urgency and priority levels' },
  { title: 'Navigation feedback', description: 'Spatial awareness in interfaces' },
  { title: 'Error sounds', description: 'Indicate problems without looking at screen' },
];

export function Section2_Fundamentals_Guidance() {
  return (
    <SectionShell title="Principle 3: Guidance">
      <M3Surface variant="tonal" className="mb-8">
        <h2 className="mb-3 flex items-center justify-center gap-2 text-2xl font-semibold">
          <MaterialSymbol name="navigation" size={28} />
          Directing Attention
        </h2>
        <p className="text-center text-m3-on-primary-container/95">
          Sound can guide user attention without requiring visual focus, helping users navigate interfaces and understand system states.
        </p>
      </M3Surface>

      <M3Surface variant="default" className="mb-8 border-l-4 border-l-m3-tertiary">
        <h3 className="mb-3 text-lg font-semibold">Why It Matters</h3>
        <ul className="space-y-2 text-m3-on-surface">
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-tertiary" />
            <span>Works when visual attention is elsewhere or limited</span>
          </li>
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-tertiary" />
            <span>Provides spatial awareness in complex interfaces</span>
          </li>
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-tertiary" />
            <span>Helps users multitask effectively</span>
          </li>
        </ul>
      </M3Surface>

      <h3 className="mb-4 text-xl font-semibold">Common Examples</h3>
      <MotionStagger as="div" className="mb-8 grid gap-4">
        {examples.map((example, index) => (
          <MotionStaggerItem key={index}>
            <M3Surface variant="default">
              <div className="flex items-center gap-3">
                <MaterialSymbol name="volume_up" size={24} className="text-m3-tertiary" />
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
            <strong>Design Tip:</strong> Use different tones for different priority levels - subtle for low priority, attention-grabbing for critical alerts.
          </p>
        </div>
      </M3Surface>
    </SectionShell>
  );
}
