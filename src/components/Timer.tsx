import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { M3Surface } from './m3/M3Surface';
import { M3FilledButton, M3OutlinedButton } from './m3/M3Buttons';

interface TimerProps {
  initialMinutes: number;
  label?: string;
}

export function Timer({ initialMinutes, label = 'Timer' }: TimerProps) {
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(initialMinutes * 60);
  };

  return (
    <M3Surface variant="raised" padding="lg" className="shadow-m3-2">
      {label ? (
        <h3 className="mb-3 text-lg font-semibold text-m3-on-surface">{label}</h3>
      ) : null}
      <motion.div
        className="mb-4 font-mono text-5xl font-bold tabular-nums text-m3-primary"
        animate={
          reduceMotion || !isRunning ? { scale: 1 } : { scale: [1, 1.02, 1] }
        }
        transition={{ duration: 1, repeat: isRunning && !reduceMotion ? Infinity : 0, ease: 'easeInOut' }}
      >
        {formatTime(seconds)}
      </motion.div>
      <div className="flex flex-wrap gap-2">
        <motion.div whileTap={{ scale: 0.97 }}>
          <M3FilledButton type="button" onClick={toggleTimer}>
            {isRunning ? <Pause size={18} /> : <Play size={18} />}
            {isRunning ? 'Pause' : 'Start'}
          </M3FilledButton>
        </motion.div>
        <M3OutlinedButton type="button" onClick={resetTimer}>
          <RotateCcw size={18} />
          Reset
        </M3OutlinedButton>
      </div>
    </M3Surface>
  );
}
