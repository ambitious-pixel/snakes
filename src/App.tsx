/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Gamepad2, LayoutPanelLeft } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-8">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-pink/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none"></div>
      </div>

      {/* Main Content Sections */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="z-10 w-full md:w-auto flex flex-col items-center md:items-start gap-8"
      >
        <div className="flex flex-col gap-2">
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-3 px-4 py-1.5 rounded-full glass border border-neon-cyan/30 w-fit"
          >
            <LayoutPanelLeft className="w-4 h-4 text-neon-cyan" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-neon-cyan">Vapor Station 01</span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter italic">
            NEON<br />
            <span className="neon-text-cyan">RHYTHM</span>
          </h1>
          <p className="text-zinc-500 max-w-xs text-sm mt-2 leading-relaxed font-medium uppercase tracking-wider">
            Survive the grid. Feel the pulse. A synchronized arcade experience.
          </p>
        </div>

        <MusicPlayer />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="z-10 flex flex-col items-center gap-4"
      >
        <SnakeGame />
      </motion.div>

      {/* Retro Floating Labels */}
      <div className="fixed bottom-8 right-8 z-20 flex flex-col items-end gap-2 text-zinc-600 font-mono text-[10px] uppercase pointer-events-none">
        <div className="flex items-center gap-2">
          <span>Processing Core</span>
          <div className="w-12 h-[1px] bg-zinc-800"></div>
        </div>
        <div className="flex items-center gap-2">
          <span>Latency: 2ms</span>
          <div className="w-8 h-[1px] bg-zinc-800"></div>
        </div>
      </div>
    </div>
  );
}
