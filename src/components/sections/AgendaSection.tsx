import { SectionShell } from '../SectionShell';
import { M3Surface } from '../m3/M3Surface';
import { MaterialSymbol } from '../m3/MaterialSymbol';
import { MotionStagger, MotionStaggerItem } from '../MotionStagger';

const agendaItems = [
  { title: 'The Icebreaker', subtitle: 'Sound Association', icon: 'hearing' },
  { title: 'The Fundamentals', subtitle: 'Why Sound Matters', icon: 'school' },
  { title: 'The Main Event', subtitle: 'Deconstruct the App', icon: 'search' },
  { title: 'The Creative Challenge', subtitle: 'Design a Sound', icon: 'draw' },
  { title: 'The Share-Back', subtitle: '& Wrap Up', icon: 'groups' },
  { title: 'Q&A', subtitle: 'and Resources', icon: 'forum' },
];

export function AgendaSection() {
  return (
    <SectionShell title="Workshop Agenda">
      <M3Surface variant="tonal" className="mb-8">
        <h2 className="mb-3 flex items-center justify-center gap-2 text-2xl font-semibold">
          <MaterialSymbol name="schedule" size={28} />
          Today's Workshop
        </h2>
        <p className="text-center text-m3-on-primary-container/95">
          A comprehensive journey through sound design in user experience, from fundamentals to practical application.
        </p>
      </M3Surface>

      <MotionStagger as="div" className="grid gap-4 md:grid-cols-2">
        {agendaItems.map((item, index) => (
          <MotionStaggerItem key={index}>
            <M3Surface variant="default" className="border-l-4 border-l-m3-primary">
              <div className="flex items-start gap-4">
                <div className="flex shrink-0 items-center justify-center rounded-full bg-m3-primary-container p-3">
                  <MaterialSymbol name={item.icon} size={24} className="text-m3-on-primary-container" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-m3-on-surface-variant">{item.subtitle}</p>
                </div>
              </div>
            </M3Surface>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </SectionShell>
  );
}
