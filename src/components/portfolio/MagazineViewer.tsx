import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MagazineSpread } from './MagazineSpread';
import { NavigationControls } from './NavigationControls';
import { FullScreenModal } from './FullScreenModal';
import { PlantDecoration } from './PlantDecoration';
import { portfolioSpreads } from './data';

export function MagazineViewer() {
  const [currentSpread, setCurrentSpread] = useState(0);
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
  const [parallaxProgress, setParallaxProgress] = useState(0);

  const totalSpreads = portfolioSpreads.length;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (fullScreenImage) return; // Don't navigate when modal is open
      
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullScreenImage, currentSpread]);

  // Update parallax on spread change
  useEffect(() => {
    setParallaxProgress(currentSpread / (totalSpreads - 1));
  }, [currentSpread, totalSpreads]);

  const handlePrevious = useCallback(() => {
    if (currentSpread > 0) {
      setCurrentSpread(prev => prev - 1);
    }
  }, [currentSpread]);

  const handleNext = useCallback(() => {
    if (currentSpread < totalSpreads - 1) {
      setCurrentSpread(prev => prev + 1);
    }
  }, [currentSpread, totalSpreads]);

  const handleJumpTo = useCallback((index: number) => {
    setCurrentSpread(index);
  }, []);

  const handlePageClick = useCallback((pageId: string, imageUrl?: string) => {
    if (imageUrl) {
      setFullScreenImage(imageUrl);
    }
  }, []);

  const handleCloseFullScreen = useCallback(() => {
    setFullScreenImage(null);
  }, []);

  // Touch/swipe handling
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }

    setTouchStart(null);
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: '#E8E6E4' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Desk background texture */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, #D4D2D0 0%, #E8E6E4 50%, #D8D6D4 100%)',
        }}
      />

      {/* Plant decorations with parallax */}
      <PlantDecoration scrollProgress={parallaxProgress} />

      {/* Magazine container */}
      <div className="relative w-full h-full flex items-center justify-center px-4 md:px-12 lg:px-24 py-20">
        {/* Magazine shadow */}
        <div 
          className="absolute w-[calc(100%-4rem)] md:w-[calc(100%-12rem)] max-w-6xl h-[60vh] md:h-[70vh]"
          style={{
            boxShadow: '0 25px 80px -20px rgba(0,0,0,0.3), 0 15px 40px -15px rgba(0,0,0,0.2)',
            borderRadius: '4px',
          }}
        />

        {/* Magazine spreads */}
        <motion.div 
          className="relative w-full max-w-6xl h-[60vh] md:h-[70vh] bg-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          <AnimatePresence mode="wait">
            <MagazineSpread
              key={currentSpread}
              spread={portfolioSpreads[currentSpread]}
              onPageClick={handlePageClick}
            />
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Navigation controls */}
      <NavigationControls
        currentSpread={currentSpread}
        totalSpreads={totalSpreads}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onJumpTo={handleJumpTo}
      />

      {/* Page number indicator */}
      <motion.div 
        className="absolute top-6 right-6 md:top-10 md:right-10 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span 
          className="text-[#2B2B2B]/60 text-sm tracking-widest"
          style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300 }}
        >
          {String(currentSpread + 1).padStart(2, '0')} / {String(totalSpreads).padStart(2, '0')}
        </span>
      </motion.div>

      {/* Keyboard hint */}
      <motion.div 
        className="hidden md:block absolute bottom-6 right-6 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span 
          className="text-[#2B2B2B]/40 text-xs tracking-wide"
          style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300 }}
        >
          Use arrow keys to navigate
        </span>
      </motion.div>

      {/* Full screen modal */}
      <FullScreenModal
        isOpen={!!fullScreenImage}
        imageUrl={fullScreenImage}
        onClose={handleCloseFullScreen}
      />
    </div>
  );
}
