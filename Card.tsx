import React, { useState, useEffect } from 'react';
import { motion, PanInfo, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { NFT } from '../types';

interface CardProps {
  nft: NFT;
  onSwipe: (dir: 'left' | 'right' | 'up') => void;
  style?: React.CSSProperties;
  index: number; // 0 is top
  swipeSensitivity?: number; // 0-100, default 50
}

export const Card: React.FC<CardProps> = ({ nft, onSwipe, index, swipeSensitivity = 50 }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [metadataLoaded, setMetadataLoaded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]); // Reduced rotation for cleaner look
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]); // Sharper opacity drop

  // Visual cues for swipe action
  const likeOpacity = useTransform(x, [30, 120], [0, 1]);
  const skipOpacity = useTransform(x, [-30, -120], [0, 1]);
  const detailsOpacity = useTransform(y, [-30, -100], [0, 1]);

  // Is this part of the specific collection?
  const isWatchersCollection = nft.creator === 'The Watchers';

  // Simulate lazy metadata loading on hover/focus
  useEffect(() => {
    let timer: any; 
    if (isHovering && !metadataLoaded) {
      timer = setTimeout(() => {
        setMetadataLoaded(true);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [isHovering, metadataLoaded]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Sensitivity Calculation
    const s = Math.max(1, Math.min(100, swipeSensitivity)) / 100;
    
    // Adjusted thresholds for improved physics
    const dragThreshold = 90 - (s * 60); // 30px to 90px
    const velocityThreshold = 500 - (s * 300);

    const xOffset = info.offset.x;
    const yOffset = info.offset.y;
    const xVelocity = info.velocity.x;

    // 1. Check Vertical Swipe (Up) for Details
    if (Math.abs(yOffset) > Math.abs(xOffset) * 1.5 && yOffset < -60) {
      onSwipe('up');
      return;
    }

    // 2. Check Horizontal Swipes (Left/Right)
    if (xOffset > dragThreshold || xVelocity > velocityThreshold) {
      onSwipe('right');
    } else if (xOffset < -dragThreshold || xVelocity < -velocityThreshold) {
      onSwipe('left');
    }
  };

  // Only the top card is interactive
  const isTop = index === 0;

  return (
    <motion.div
      style={{ 
        x: isTop ? x : 0, 
        y: isTop ? y : 0, 
        rotate: isTop ? rotate : 0,
        zIndex: 100 - index,
        scale: 1 - index * 0.04, // Tighter stacking
        top: index * 8, // Tighter stacking
        opacity: index > 2 ? 0 : 1, 
      }}
      drag={isTop ? true : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9} 
      whileHover={isTop ? { scale: 1.02, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)" } : {}}
      whileTap={isTop ? { scale: 0.99, cursor: "grabbing" } : {}}
      exit={{ 
        x: x.get() < 0 ? -300 : 300, 
        opacity: 0, 
        transition: { duration: 0.3 } 
      }}
      onHoverStart={() => isTop && setIsHovering(true)}
      onHoverEnd={() => isTop && setIsHovering(false)}
      onDragEnd={handleDragEnd}
      className="absolute w-full h-[65vh] bg-secondary border border-border overflow-hidden shadow-2xl origin-bottom cursor-grab active:cursor-grabbing rounded-xl"
    >
      {/* Loading Skeleton */}
      {!imageLoaded && (
        <div className="absolute inset-0 bg-secondary animate-pulse z-10 flex flex-col">
          <div className="flex-1 bg-white/5" />
          <div className="h-32 p-6 space-y-3">
            <div className="h-6 w-3/4 bg-white/10 rounded" />
            <div className="h-4 w-1/2 bg-white/10 rounded" />
          </div>
        </div>
      )}

      {/* Image with Load Handler */}
      <img 
        src={nft.imageUrl} 
        alt={nft.title}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setImageLoaded(true)}
        draggable={false}
      />
      
      {/* Gradient Overlay - Deeper at bottom for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90 opacity-100 pointer-events-none" />

      {/* SPECIAL COLLECTION BADGE */}
      {isWatchersCollection && (
         <div className="absolute top-4 left-4 z-20">
            <div className="bg-blue-500/20 backdrop-blur-md border border-blue-400/50 px-3 py-1.5 rounded-sm shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Collection Verified</span>
            </div>
         </div>
      )}

      {/* Swipe Indicators */}
      <motion.div style={{ opacity: likeOpacity }} className="absolute top-12 left-8 border-4 border-green-500 px-4 py-2 transform -rotate-12 z-20 pointer-events-none rounded-lg bg-green-500/20 backdrop-blur-sm">
        <span className="text-green-400 font-bold tracking-widest text-4xl uppercase">Like</span>
      </motion.div>
      <motion.div style={{ opacity: skipOpacity }} className="absolute top-12 right-8 border-4 border-red-500 px-4 py-2 transform rotate-12 z-20 pointer-events-none rounded-lg bg-red-500/20 backdrop-blur-sm">
        <span className="text-red-500 font-bold tracking-widest text-4xl uppercase">Pass</span>
      </motion.div>
      <motion.div style={{ opacity: detailsOpacity }} className="absolute bottom-1/3 left-0 right-0 text-center z-20 pointer-events-none">
        <span className="text-white font-bold tracking-[0.2em] text-sm bg-black/60 px-6 py-2 rounded-full border border-white/20 backdrop-blur-md">DETAILS</span>
      </motion.div>

      {/* Tavarn AI Price Tag - Enhanced */}
      <div className="absolute top-4 right-4 z-20 flex flex-col items-end">
         <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-lg shadow-xl">
           <div className="flex items-center justify-end gap-1.5 mb-1">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
             </span>
             <span className="text-[10px] text-accent uppercase tracking-wider font-bold">Tavarn Valuation</span>
           </div>
           <div className="flex items-center gap-3 justify-end">
              <span className="text-white font-bold text-lg leading-none">${nft.price.toLocaleString()}</span>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded bg-white/5 ${nft.tavarnTrend === 'up' ? 'text-green-400' : nft.tavarnTrend === 'down' ? 'text-red-400' : 'text-gray-400'}`}>
                {nft.tavarnValuationDiff}
              </span>
           </div>
         </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-3 pointer-events-none z-10">
        <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-accent text-[10px] tracking-widest uppercase bg-white/10 px-2 py-0.5 rounded-sm">{nft.type}</span>
              {isWatchersCollection && <span className="text-blue-400 text-[10px] tracking-widest uppercase font-bold">★ Featured</span>}
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight drop-shadow-md">{nft.title}</h2>
            <p className="text-sm text-gray-300 mt-1 font-medium">{nft.creator}</p>
          </div>
          <div className="text-right">
            <p className="text-green-400 text-xs mt-1 bg-green-900/40 border border-green-500/20 px-2 py-1.5 rounded-md font-mono">
              YIELD: {nft.estimatedYield}
            </p>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">
            {nft.revenueModel}
          </p>
        </div>

        {/* Lazy Metadata Indicator */}
        <AnimatePresence>
          {isTop && !metadataLoaded && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-2 items-center mt-1"
            >
               <div className="w-3 h-3 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
               <span className="text-[10px] text-accent uppercase">Verifying Chain Data...</span>
            </motion.div>
          )}
          {isTop && metadataLoaded && (
             <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="flex gap-2 items-center mt-1"
           >
              <span className="text-green-500 text-lg">✓</span>
              <span className="text-[10px] text-green-400 uppercase font-bold">Metadata Verified</span>
           </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};