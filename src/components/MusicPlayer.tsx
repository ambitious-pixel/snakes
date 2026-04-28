import { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  { id: 1, title: "Neon Pulse", artist: "AI Cyberpunk", duration: "3:45", color: "var(--color-neon-cyan)" },
  { id: 2, title: "Midnight Grid", artist: "Vapor Synth", duration: "4:20", color: "var(--color-neon-pink)" },
  { id: 3, title: "Electric Viper", artist: "Deep Technoid", duration: "3:10", color: "var(--color-neon-lime)" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div id="music-player" className="glass p-6 rounded-2xl flex flex-col gap-4 w-full max-w-md">
      <div className="flex items-center gap-4">
        <motion.div 
          animate={{ 
            rotate: isPlaying ? 360 : 0,
            scale: isPlaying ? [1, 1.05, 1] : 1
          }}
          transition={{ 
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-16 h-16 rounded-full flex items-center justify-center bg-zinc-900 border border-white/10"
          style={{ boxShadow: isPlaying ? `0 0 20px ${currentTrack.color}44` : 'none' }}
        >
          <Music2 className="w-8 h-8" style={{ color: currentTrack.color }} />
        </motion.div>
        
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <h3 className="text-xl font-bold truncate tracking-tight">{currentTrack.title}</h3>
              <p className="text-sm text-zinc-400 uppercase tracking-widest font-medium">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-1">
        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full"
            style={{ backgroundColor: currentTrack.color, width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">
          <span>0:45</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1 text-zinc-500">
           <Volume2 className="w-4 h-4" />
           <div className="w-16 h-0.5 bg-zinc-800 rounded-full overflow-hidden">
             <div className="w-2/3 h-full bg-zinc-600" />
           </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={handlePrev}
            className="text-zinc-400 hover:text-white transition-colors p-2"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all border border-white/10 bg-white/5 hover:scale-110 active:scale-95"
            style={{ color: currentTrack.color, borderColor: `${currentTrack.color}44` }}
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>

          <button 
            onClick={handleNext}
            className="text-zinc-400 hover:text-white transition-colors p-2"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        <div className="w-16 flex justify-end">
           {/* Placeholder for spacer */}
        </div>
      </div>

      {/* Mini Visualizer */}
      <div className="flex items-end justify-center gap-1 h-8 opacity-50">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [10, 24, 8, 20, 10] : 4
            }}
            transition={{ 
              duration: 0.5 + Math.random() * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.05
            }}
            className="w-1 rounded-full"
            style={{ backgroundColor: currentTrack.color }}
          />
        ))}
      </div>
    </div>
  );
}
