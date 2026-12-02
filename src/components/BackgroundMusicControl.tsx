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
          ? 'bg-[#263B58] border-[#63A9FF] text-[#F4F7FB] shadow-[0_0_24px_rgba(99,169,255,0.22)]'
          : 'bg-[#263B58]/90 border-[#344B69] text-[#B9D5F5] hover:border-[#63A9FF] hover:text-[#F4F7FB] shadow-lg'
      }`}
    >
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
          isPlaying ? 'bg-[#63A9FF] text-[#101827]' : 'bg-[#101827] text-[#AAB8CA]'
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
