import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationControlsProps {
  currentSpread: number;
  totalSpreads: number;
  onPrevious: () => void;
  onNext: () => void;
  onJumpTo: (index: number) => void;
}

export function NavigationControls({
  currentSpread,
  totalSpreads,
  onPrevious,
  onNext,
  onJumpTo,
}: NavigationControlsProps) {
  const canGoPrevious = currentSpread > 0;
  const canGoNext = currentSpread < totalSpreads - 1;

  return (
    <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 md:gap-8">
      {/* Previous Button */}
      <motion.button
        whileHover={{ scale: canGoPrevious ? 1.1 : 1 }}
        whileTap={{ scale: canGoPrevious ? 0.95 : 1 }}
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={`
          p-2 md:p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg
          transition-all duration-200
          ${canGoPrevious 
            ? 'hover:bg-white text-[#1A1A1A] cursor-pointer' 
            : 'text-gray-300 cursor-not-allowed'
          }
        `}
        aria-label="Previous spread"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </motion.button>

      {/* Page Indicators */}
      <div className="flex items-center gap-2 md:gap-3">
        {Array.from({ length: totalSpreads }).map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onJumpTo(index)}
            className={`
              transition-all duration-300 rounded-full
              ${index === currentSpread 
                ? 'w-6 md:w-8 h-2 bg-[#1A1A1A]' 
                : 'w-2 h-2 bg-[#1A1A1A]/30 hover:bg-[#1A1A1A]/50'
              }
            `}
            aria-label={`Go to spread ${index + 1}`}
          />
        ))}
      </div>

      {/* Next Button */}
      <motion.button
        whileHover={{ scale: canGoNext ? 1.1 : 1 }}
        whileTap={{ scale: canGoNext ? 0.95 : 1 }}
        onClick={onNext}
        disabled={!canGoNext}
        className={`
          p-2 md:p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg
          transition-all duration-200
          ${canGoNext 
            ? 'hover:bg-white text-[#1A1A1A] cursor-pointer' 
            : 'text-gray-300 cursor-not-allowed'
          }
        `}
        aria-label="Next spread"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </motion.button>
    </div>
  );
}
