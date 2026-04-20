import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, AlertCircle } from 'lucide-react';
import { M3Surface } from './m3/M3Surface';
import { M3FilledButton } from './m3/M3Buttons';

interface AudioPlayerProps {
  src: string;
  label: string;
}

export function AudioPlayer({ src, label }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = useCallback(async () => {
    const el = audioRef.current;
    if (!el) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    setLoadError(null);
    try {
      await el.play();
      setIsPlaying(true);
    } catch (e) {
      setIsPlaying(false);
      const msg = e instanceof Error ? e.message : 'Playback blocked';
      setLoadError(msg);
    }
  }, [isPlaying]);

  const handleEnded = () => {
    setIsPlaying(false);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleError = () => {
    setIsPlaying(false);
    setLoadError('Could not load audio file');
  };

  return (
    <M3Surface variant={isPlaying ? "tonal" : "raised"} className="transition-all duration-[var(--md-sys-motion-duration-short)] hover:shadow-m3-3 border-2 border-transparent">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-m3-on-surface">{label}</p>
          {isPlaying && (
            <motion.div 
              className="mt-2 flex items-end gap-1 h-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-m3-primary rounded-full"
                  animate={{
                    height: [4, 20, 4],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </motion.div>
          )}
          <audio
            ref={audioRef}
            src={src}
            preload="auto"
            onEnded={handleEnded}
            onPause={handlePause}
            onError={handleError}
            className="hidden"
          />
        </div>
        <motion.div whileTap={{ scale: 0.97 }} animate={isPlaying ? { scale: [1, 1.05, 1] } : {}} transition={{ duration: 0.5, repeat: Infinity }}>
          <M3FilledButton onClick={() => void togglePlay()} className="w-full shrink-0 sm:w-auto">
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            {isPlaying ? 'Pause' : 'Play'}
          </M3FilledButton>
        </motion.div>
      </div>
      <div className="mt-3 flex items-center gap-2 text-sm text-m3-on-surface-variant">
        <Volume2 size={16} aria-hidden />
        <span>{isPlaying ? 'Now playing...' : 'Tap to play'}</span>
      </div>
      {loadError ? (
        <div className="mt-2 flex items-center gap-2 text-sm text-m3-error">
          <AlertCircle size={16} aria-hidden />
          <span>{loadError}</span>
        </div>
      ) : null}
    </M3Surface>
  );
}
