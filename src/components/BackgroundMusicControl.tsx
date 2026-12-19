import React from 'react';
import { motion } from 'motion/react';
import { Music, VolumeX } from 'lucide-react';

interface BackgroundMusicControlProps {
  isPlaying: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export const BackgroundMusicControl: React.FC<BackgroundMusicControlProps> = ({
  isPlaying,
  onToggle,
  disabled = false,
}) => {
  if (disabled) return null;

  return (
    <motion.button
      type="button"
      data-music-control="true"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
      className={`fixed bottom-36 right-4 lg:bottom-24 lg:right-6 z-30 safe-bottom rounded-full px-3.5 py-2 flex items-center gap-2.5 transition-all duration-200 cursor-pointer border ${
        isPlaying
          ? 'bg-[#161026] border-[#c9a65e] text-[#f6f4fc] shadow-[0_0_24px_rgba(201,166,94,0.22)]'
          : 'bg-[#161026]/90 border-[#382c54] text-[#d4d0e6] hover:border-[#c9a65e] hover:text-[#f6f4fc] shadow-lg'
      }`}
    >
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
          isPlaying ? 'bg-[#c9a65e] text-[#07060d]' : 'bg-[#07060d] text-[#a8a2c2]'
        }`}
      >
        {isPlaying ? <Music className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
      </span>

      <span className="hidden sm:inline text-[11px] font-mono font-semibold tracking-wide uppercase">
        {isPlaying ? 'Music On' : 'Soundtrack'}
      </span>
    </motion.button>
  );
};
