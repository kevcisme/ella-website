import { motion } from 'framer-motion';
import { PageContent } from './PageContent';
import { SpreadData } from './types';

interface MagazineSpreadProps {
  spread: SpreadData;
  onPageClick: (pageId: string, imageUrl?: string) => void;
}

export function MagazineSpread({ spread, onPageClick }: MagazineSpreadProps) {
  return (
    <motion.div 
      className="flex w-full h-full"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Left Page */}
      <div className="w-1/2 h-full relative">
        <div className="absolute inset-0 shadow-lg">
          {spread.leftPage && (
            <PageContent 
              content={spread.leftPage} 
              onClick={() => onPageClick(spread.leftPage!.id, spread.leftPage!.image)}
            />
          )}
        </div>
        {/* Binding shadow on right edge */}
        <div 
          className="absolute top-0 right-0 w-8 h-full pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to left, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 40%, transparent 100%)',
          }}
        />
      </div>

      {/* Gutter / Binding */}
      <div className="w-1 md:w-2 h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 shadow-inner relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent" />
      </div>

      {/* Right Page */}
      <div className="w-1/2 h-full relative">
        <div className="absolute inset-0 shadow-lg">
          {spread.rightPage && (
            <PageContent 
              content={spread.rightPage} 
              onClick={() => onPageClick(spread.rightPage!.id, spread.rightPage!.image)}
            />
          )}
        </div>
        {/* Binding shadow on left edge */}
        <div 
          className="absolute top-0 left-0 w-8 h-full pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to right, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 40%, transparent 100%)',
          }}
        />
      </div>
    </motion.div>
  );
}
