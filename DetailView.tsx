import React, { useState, useEffect } from 'react';
import { motion, PanInfo, AnimatePresence } from 'framer-motion';
import { NFT } from '../types';
import { Button } from './Button';

interface DetailViewProps {
  nft: NFT;
  onClose: () => void;
  onBuy: () => void;
  onShare: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({ nft, onClose, onBuy, onShare }) => {
  const [detailsLoaded, setDetailsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDetailsLoaded(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.y > 100) {
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }} // Restrict movement but detect drag
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      className="fixed inset-0 z-50 flex flex-col bg-primary h-full w-full"
    >
      {/* Top Bar / Handle */}
      <div className="w-full flex justify-center pt-4 pb-2 bg-primary cursor-grab active:cursor-grabbing z-10 relative border-b border-white/5">
        <div className="w-12 h-1 bg-border rounded-full opacity-50" />
      </div>

      <div className="absolute top-4 right-4 z-20">
         <button onClick={onShare} className="bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 text-text hover:bg-white/20 active:scale-95 transition-all shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
              <polyline points="16 6 12 2 8 6"></polyline>
              <line x1="12" y1="2" x2="12" y2="15"></line>
            </svg>
         </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        <div className="aspect-square bg-secondary mb-8 overflow-hidden relative group rounded-xl shadow-2xl border border-white/5">
             <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${nft.imageUrl})` }}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
           
           <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-xl px-4 py-2 border border-white/10 rounded-lg shadow-lg">
              <span className="text-[10px] uppercase text-accent tracking-widest block mb-1 font-bold">Live Valuation</span>
              <div className="flex items-baseline gap-2">
                 <span className="text-xl font-bold text-white tracking-tight">${nft.price.toLocaleString()}</span>
                 <span className={`text-xs font-bold ${nft.tavarnTrend === 'up' ? 'text-green-400' : 'text-gray-400'}`}>{nft.tavarnValuationDiff}</span>
              </div>
           </div>
        </div>

        <div className="space-y-8 pb-32">
          {/* Header */}
          <div>
             <div className="flex items-center gap-2 mb-3">
                <span className="bg-white/10 px-2 py-1 text-[10px] uppercase tracking-wider text-white border border-white/10 rounded-sm">
                  {nft.type}
                </span>
                <span className="bg-green-500/10 px-2 py-1 text-[10px] uppercase tracking-wider text-green-400 border border-green-500/20 rounded-sm">
                  Verified Income
                </span>
             </div>
            <h1 className="text-4xl font-bold text-white mb-2 leading-tight">{nft.title}</h1>
            <p className="text-accent text-sm font-medium">Created by <span className="text-white">{nft.creator}</span></p>
          </div>

          {/* Financials */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary/50 p-4 border border-border rounded-lg">
              <label className="text-[10px] uppercase tracking-widest text-accent block mb-1 font-bold">Floor Price</label>
              <span className="text-2xl text-white font-medium">${nft.price.toLocaleString()}</span>
            </div>
            <div className="bg-green-900/10 p-4 border border-green-500/20 rounded-lg">
              <label className="text-[10px] uppercase tracking-widest text-green-400/80 block mb-1 font-bold">Est. Yield</label>
              <span className="text-2xl text-green-400 font-medium">{nft.estimatedYield}</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white opacity-80">Description</h3>
            <p className="text-gray-300 text-sm leading-relaxed border-l-2 border-accent/30 pl-4 py-1">
              {nft.description}
            </p>
          </div>

          {/* Revenue Model (Lazy Loaded) */}
          <div className="space-y-3 min-h-[100px]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white opacity-80">Revenue Model</h3>
            <AnimatePresence mode="wait">
              {!detailsLoaded ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-4 bg-secondary border border-border animate-pulse rounded-lg"
                >
                  <div className="h-4 w-1/3 bg-white/10 mb-2 rounded" />
                  <div className="h-3 w-3/4 bg-white/5 rounded" />
                </motion.div>
              ) : (
                <motion.div
                   key="content"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="p-4 bg-secondary/30 border border-border rounded-lg"
                >
                  <h4 className="text-white font-bold mb-2">{nft.revenueModel}</h4>
                  <p className="text-accent text-xs leading-relaxed opacity-90">
                    {nft.utilityDetails}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

           {/* Contract Data */}
           <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white opacity-80">Smart Contract</h3>
            <div className="font-mono text-xs text-accent break-all bg-black/40 p-3 rounded border border-white/5 flex items-center justify-between">
              <span>0x71C...392F</span>
              <span className="text-green-500 flex items-center gap-1 font-bold">
                 <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                 Verified
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-primary/80 backdrop-blur-xl border-t border-white/10 flex gap-3 pb-safe-bottom z-50 shadow-[0_-10px_50px_rgba(0,0,0,0.8)]">
        <Button variant="outline" className="flex-1 font-bold border-white/20 hover:bg-white/5" onClick={onClose}>
          CLOSE
        </Button>
        <Button 
            variant="primary" 
            className="flex-[2] font-extrabold text-base tracking-widest shadow-[0_0_25px_rgba(255,255,255,0.1)] bg-gradient-to-r from-gray-100 to-gray-300 text-black border-none hover:brightness-110 transform active:scale-[0.98] transition-all" 
            onClick={onBuy}
        >
          BUY NOW
        </Button>
      </div>
    </motion.div>
  );
};