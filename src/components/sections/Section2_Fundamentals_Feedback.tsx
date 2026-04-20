import { SectionShell } from '../SectionShell';
import { M3Surface } from '../m3/M3Surface';
import { MaterialSymbol } from '../m3/MaterialSymbol';
import { MotionStagger, MotionStaggerItem } from '../MotionStagger';

const examples = [
  { title: 'Send button', description: 'Confirmation that message is sent' },
  { title: 'Delete action', description: 'Finality and weight of the action' },
  { title: 'Success state', description: 'Celebration and completion' },
  { title: 'Form submission', description: 'Acknowledgment of data entry' },
];

export function Section2_Fundamentals_Feedback() {
  return (
    <SectionShell title="Principle 1: Feedback">
      <M3Surface variant="tonal" className="mb-8">
        <h2 className="mb-3 flex items-center justify-center gap-2 text-2xl font-semibold">
          <MaterialSymbol name="check_circle" size={28} />
          Confirming Actions
        </h2>
        <p className="text-center text-m3-on-primary-container/95">
          Sound provides immediate confirmation that user actions have been registered, reducing uncertainty and improving confidence in the interface.
        </p>
      </M3Surface>

      <M3Surface variant="default" className="mb-8 border-l-4 border-l-m3-primary">
        <h3 className="mb-3 text-lg font-semibold">Why It Matters</h3>
        <ul className="space-y-2 text-m3-on-surface">
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-primary" />
            <span>Reduces cognitive load by confirming actions without visual attention</span>
          </li>
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-primary" />
            <span>Provides immediate system response</span>
          </li>
          <li className="flex items-start gap-2">
            <MaterialSymbol name="arrow_right" size={20} className="mt-0.5 shrink-0 text-m3-primary" />
            <span>Creates sense of control and agency for users</span>
          </li>
        </ul>
      </M3Surface>

      <h3 className="mb-4 text-xl font-semibold">Common Examples</h3>
      <MotionStagger as="div" className="mb-8 grid gap-4">
        {examples.map((example, index) => (
          <MotionStaggerItem key={index}>
            <M3Surface variant="default">
              <div className="flex items-center gap-3">
                <MaterialSymbol name="volume_up" size={24} className="text-m3-primary" />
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
            <strong>Design Tip:</strong> Keep feedback sounds short (under 1 second) and pleasant. Avoid harsh or alarming sounds for routine actions.
          </p>
        </div>
      </M3Surface>
    </SectionShell>
  );
}
