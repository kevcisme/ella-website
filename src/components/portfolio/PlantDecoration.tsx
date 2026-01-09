import { motion, useScroll, useTransform } from 'framer-motion';

interface PlantDecorationProps {
  scrollProgress: number;
}

export function PlantDecoration({ scrollProgress }: PlantDecorationProps) {
  // Monstera parallax effect
  const monsteraY = scrollProgress * 30;
  const palmY = scrollProgress * -20;

  return (
    <>
      {/* Monstera leaf - bottom left */}
      <motion.div
        className="absolute -bottom-10 -left-10 md:-bottom-20 md:-left-20 w-48 md:w-80 h-48 md:h-80 pointer-events-none z-20 opacity-70"
        style={{
          transform: `translateY(${monsteraY}px)`,
        }}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 0.7, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <img
          src="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80"
          alt=""
          className="w-full h-full object-contain filter blur-[1px]"
          style={{ 
            transform: 'rotate(-15deg) scale(1.2)',
            filter: 'blur(1px) saturate(0.8)',
          }}
        />
      </motion.div>

      {/* Palm leaf - top right */}
      <motion.div
        className="absolute -top-10 -right-10 md:-top-20 md:-right-20 w-40 md:w-64 h-40 md:h-64 pointer-events-none z-20 opacity-60"
        style={{
          transform: `translateY(${palmY}px)`,
        }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 0.6, x: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <img
          src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&q=80"
          alt=""
          className="w-full h-full object-contain"
          style={{ 
            transform: 'rotate(25deg) scale(1.3)',
            filter: 'blur(2px) saturate(0.7)',
          }}
        />
      </motion.div>

      {/* Small accent leaf - bottom right */}
      <motion.div
        className="hidden md:block absolute bottom-20 -right-5 w-32 h-32 pointer-events-none z-20 opacity-40"
        style={{
          transform: `translateY(${monsteraY * 0.5}px)`,
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <img
          src="https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400&q=80"
          alt=""
          className="w-full h-full object-contain"
          style={{ 
            transform: 'rotate(45deg)',
            filter: 'blur(2px) saturate(0.6)',
          }}
        />
      </motion.div>
    </>
  );
}
