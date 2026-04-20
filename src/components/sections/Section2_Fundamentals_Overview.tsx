import { SectionShell } from '../SectionShell';
import { M3Surface } from '../m3/M3Surface';
import { MaterialSymbol } from '../m3/MaterialSymbol';
import { MotionStagger, MotionStaggerItem } from '../MotionStagger';

const principles = [
  {
    name: 'Feedback',
    icon: 'check_circle',
    description: 'Confirming user actions through sound',
    color: 'green',
  },
  {
    name: 'Branding',
    icon: 'branding_watermark',
    description: 'Creating a recognizable sonic identity',
    color: 'purple',
  },
  {
    name: 'Guidance',
    icon: 'navigation',
    description: 'Directing attention without visual cues',
    color: 'blue',
  },
  {
    name: 'Emotion',
    icon: 'favorite',
    description: 'Setting tone and creating delight',
    color: 'pink',
  },
];

export function Section2_Fundamentals_Overview() {
  return (
    <SectionShell title="Why Sound Matters">
      <M3Surface variant="tonal" className="mb-8">
        <h2 className="mb-3 flex items-center justify-center gap-2 text-2xl font-semibold">
          <MaterialSymbol name="lightbulb" size={28} />
          Core Principles
        </h2>
        <p className="text-center text-m3-on-primary-container/95">
          Sound in UX serves four essential functions. Understanding these principles helps us design more effective and engaging user experiences.
        </p>
      </M3Surface>

      <MotionStagger as="div" className="mb-8 grid gap-6 md:grid-cols-2">
        {principles.map((principle, index) => (
          <MotionStaggerItem key={index}>
            <M3Surface
              variant="default"
              className="group cursor-pointer border-2 border-transparent transition-all hover:border-m3-primary"
            >
              <div className="flex items-start gap-4">
                <div className={`flex shrink-0 items-center justify-center rounded-full bg-${principle.color}-100 p-4`}>
                  <MaterialSymbol name={principle.icon} size={32} className={`text-${principle.color}-600`} />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-bold">{principle.name}</h3>
                  <p className="text-m3-on-surface-variant">{principle.description}</p>
                </div>
              </div>
            </M3Surface>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </SectionShell>
  );
}
