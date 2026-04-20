import { AudioPlayer } from './AudioPlayer';
import { SectionShell } from './SectionShell';
import { M3Surface } from './m3/M3Surface';
import { MotionStagger, MotionStaggerItem } from './MotionStagger';
import { MaterialSymbol } from './m3/MaterialSymbol';

const questions = [
  'Why does the Netflix sound feel "cinematic"?',
  'Why does the error buzz feel "negative"?',
  'What emotions do these sounds evoke?',
];

export function Section1_Icebreaker() {
  return (
    <SectionShell title="Sound Association">
      <M3Surface variant="tonal" className="mb-8">
        <p className="leading-relaxed text-center text-m3-on-primary-container/95">
          Play each sound below. Write down the first word or feeling that comes to mind for each. Then share your
          responses with the group.
        </p>
      </M3Surface>

      <MotionStagger className="mb-8 grid gap-4">
        <MotionStaggerItem>
          <AudioPlayer src="/sounds/intel_inside.mp3" label="1. Intel Inside" />
        </MotionStaggerItem>
        <MotionStaggerItem>
          <AudioPlayer src="/sounds/netflix-tadum.mp3" label="2. Netflix &apos;Ta-Dum&apos;" />
        </MotionStaggerItem>
        <MotionStaggerItem>
          <AudioPlayer src="/sounds/vinyl-crackle.wav" label="3. Vinyl Crackle" />
        </MotionStaggerItem>
        <MotionStaggerItem>
          <AudioPlayer src="/sounds/error-buzz.wav" label="4. Error Buzz" />
        </MotionStaggerItem>
        <MotionStaggerItem>
          <AudioPlayer src="/sounds/swoosh.wav" label="5. Swoosh" />
        </MotionStaggerItem>
      </MotionStagger>

      <M3Surface variant="default" className="border-m3-secondary-container/50 bg-m3-secondary-container/35">
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-m3-on-secondary-container">
          <MaterialSymbol name="forum" size={28} />
          Discussion questions
        </h2>
        <MotionStagger as="ul" className="space-y-3 text-m3-on-surface">
          {questions.map((q) => (
            <MotionStaggerItem as="li" key={q} className="flex items-start gap-3">
              <MaterialSymbol name="check_circle" size={22} className="mt-0.5 shrink-0 text-m3-primary" />
              <span>{q}</span>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </M3Surface>
    </SectionShell>
  );
}
