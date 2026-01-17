import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MOCK_NFTS } from './constants';
import { NFT, ViewState, UserState, FilterState, AppSettings } from './types';
import { Logo } from './components/Logo';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { DetailView } from './components/DetailView';
import { FilterModal } from './components/FilterModal';
import { MintView } from './components/MintView';
import { SettingsView } from './components/SettingsView';
import { Toast } from './components/Toast';

// Sub-components for cleaner App.tsx
const NavBar: React.FC<{ active: ViewState; onNavigate: (v: ViewState) => void }> = ({ active, onNavigate }) => (
  <nav className="fixed bottom-0 left-0 right-0 h-16 bg-primary border-t border-border flex justify-around items-center z-40 pb-safe-bottom">
    <button onClick={() => onNavigate('MARKETPLACE')} className={`text-xs font-bold tracking-widest uppercase ${active === 'MARKETPLACE' ? 'text-text' : 'text-accent opacity-50'}`}>
      Discover
    </button>
    <button onClick={() => onNavigate('SAVED')} className={`text-xs font-bold tracking-widest uppercase ${active === 'SAVED' ? 'text-text' : 'text-accent opacity-50'}`}>
      Saved
    </button>
    <button onClick={() => onNavigate('PROFILE')} className={`text-xs font-bold tracking-widest uppercase ${active === 'PROFILE' ? 'text-text' : 'text-accent opacity-50'}`}>
      Profile
    </button>
  </nav>
);

const LandingPage: React.FC<{ onConnect: () => void }> = ({ onConnect }) => (
  <div className="h-full flex flex-col p-6 pt-12 relative">
    <div className="flex-1 flex flex-col justify-center gap-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Logo className="scale-125 origin-left mb-8" />
        <h1 className="text-5xl font-medium leading-[1.1] tracking-tight text-text">
          Utility. <br/>
          Not Hype.
        </h1>
        <p className="text-accent text-lg leading-relaxed max-w-xs border-l-2 border-border pl-4">
          The first marketplace for revenue-generating NFTs. 
          Swipe to discover assets that work for you.
        </p>
        <p className="text-accent/60 text-xs uppercase tracking-widest pt-4">
          Making NFTs Great Again.
        </p>
      </motion.div>
    </div>
    
    <div className="mb-8">
      <Button fullWidth onClick={onConnect} className="mb-4">
        CONNECT WALLET
      </Button>
      <div className="text-center space-y-2">
        <p className="text-xs text-accent uppercase tracking-widest opacity-60">
          Web3 • Non-Custodial • Secure
        </p>
        <p className="text-[10px] text-accent/40 uppercase tracking-widest mt-8">
          Powered by DETOVA LABS
        </p>
      </div>
    </div>
  </div>
);

const SavedView: React.FC<{ savedIds: string[] }> = ({ savedIds }) => {
  const savedNfts = MOCK_NFTS.filter(n => savedIds.includes(n.id));

  return (
    <div className="pt-20 px-6 pb-24 h-full overflow-y-auto">
      <h2 className="text-2xl font-medium mb-6">Saved Assets</h2>
      {savedNfts.length === 0 ? (
        <p className="text-accent text-sm">No saved assets yet. Swipe right to save.</p>
      ) : (
        <div className="space-y-4">
          {savedNfts.map(nft => (
            <div key={nft.id} className="flex gap-4 bg-secondary p-3 border border-border">
               <div 
                className="w-16 h-16 bg-cover bg-center shrink-0"
                style={{ backgroundImage: `url(${nft.imageUrl})` }}
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-text font-medium truncate">{nft.title}</h3>
                <p className="text-accent text-xs">{nft.revenueModel}</p>
                <div className="flex justify-between items-center mt-1">
                   <p className="text-green-400 text-sm">{nft.estimatedYield}</p>
                   <p className="text-text text-sm">${nft.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const LoadingScreen: React.FC = () => (
  <div className="h-full flex flex-col items-center justify-center p-6 space-y-4">
    <div className="w-12 h-12 border-4 border-text border-t-transparent rounded-full animate-spin" />
    <p className="text-xs font-bold uppercase tracking-widest text-accent animate-pulse">
      Syncing Blockchain Data...
    </p>
  </div>
);

export default function App() {
  const [view, setView] = useState<ViewState>('LANDING');
  const [isLoading, setIsLoading] = useState(false);
  
  // Data State
  const [deck, setDeck] = useState<NFT[]>([]);
  const [activeNft, setActiveNft] = useState<NFT | null>(null);
  
  // Filter State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    types: [],
    revenueModels: []
  });
  
  // User State
  const [user, setUser] = useState<UserState>({
    walletConnected: false,
    address: null,
    liked: [],
    viewed: []
  });

  // App Settings
  const [settings, setSettings] = useState<AppSettings>({
    swipeSensitivity: 50,
    darkMode: true,
    hapticFeedback: true
  });

  // UI State
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: 'success' | 'info' }>({ visible: false, message: '', type: 'success' });

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ visible: true, message, type });
  };

  const connectWallet = () => {
    setIsLoading(true);
    setTimeout(() => {
      setUser(prev => ({ ...prev, walletConnected: true, address: "0x71C...392F" }));
      // Initialize deck with "The Watchers" first
      setDeck(MOCK_NFTS);
      setIsLoading(false);
      setView('MARKETPLACE');
      showToast('Wallet Connected');
    }, 1500);
  };

  const disconnectWallet = () => {
    setUser({ walletConnected: false, address: null, liked: [], viewed: [] });
    setDeck([]);
    setView('LANDING');
    showToast('Wallet Disconnected', 'info');
  };

  const handleSwipe = (direction: 'left' | 'right' | 'up') => {
    const currentNft = deck[0];
    if (!currentNft) return;

    if (direction === 'up') {
      setActiveNft(currentNft);
      return; 
    }

    const newDeck = deck.slice(1);
    setDeck(newDeck);

    if (direction === 'right') {
      setUser(prev => ({ ...prev, liked: [...prev.liked, currentNft.id] }));
      showToast('Asset Saved', 'info');
    }

    if (newDeck.length === 0) {
      // In a real app, fetch more here.
    }
  };

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    setIsFilterOpen(false);
    
    // Reset deck with filtered items
    const filtered = MOCK_NFTS.filter(nft => {
      const typeMatch = newFilters.types.length === 0 || newFilters.types.includes(nft.type);
      const modelMatch = newFilters.revenueModels.length === 0 || newFilters.revenueModels.includes(nft.revenueModel);
      return typeMatch && modelMatch;
    });
    
    setDeck(filtered);
    showToast(`${filtered.length} assets found`, 'info');
  };

  const handleBuy = (nft: NFT) => {
    setActiveNft(null);
    showToast(`Purchased ${nft.title}!`, 'success');
  };

  const handleMint = () => {
    setView('PROFILE');
    showToast('Asset Deployed to Marketplace', 'success');
  };

  const handleShare = (nft: NFT) => {
    // Simulate clipboard copy
    showToast('Asset Link Copied', 'info');
  };

  const handlePlaceholderSell = () => {
    showToast('Sell functionality coming soon', 'info');
  };

  const showNav = ['MARKETPLACE', 'SAVED', 'PROFILE'].includes(view) && !isLoading;

  return (
    <div className="relative w-full h-[100dvh] bg-primary text-text overflow-hidden font-sans">
      
      {/* Top Header */}
      {view !== 'LANDING' && !isLoading && (
        <header className="fixed top-0 left-0 right-0 h-16 px-6 flex items-center justify-between z-30 bg-primary/90 backdrop-blur-sm border-b border-border">
          <Logo className="scale-75 origin-left" />
          <div className="flex items-center gap-4">
             {view === 'MARKETPLACE' && (
               <button 
                 onClick={() => setIsFilterOpen(true)}
                 className="text-xs font-medium text-accent hover:text-text uppercase tracking-wider flex items-center gap-2"
               >
                 Filters
                 {(filters.types.length > 0 || filters.revenueModels.length > 0) && (
                   <div className="w-1.5 h-1.5 bg-text rounded-full" />
                 )}
               </button>
             )}
            {user.walletConnected && (
                <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                <span className="text-xs font-mono text-accent">{user.address}</span>
                </div>
            )}
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="h-full w-full relative max-w-md mx-auto">
        <AnimatePresence mode="wait">
          
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <LoadingScreen />
            </motion.div>
          ) : (
            <>
              {view === 'LANDING' && (
                <motion.div 
                  key="landing"
                  exit={{ opacity: 0, y: -20 }}
                  className="h-full"
                >
                  <LandingPage onConnect={connectWallet} />
                </motion.div>
              )}

              {view === 'MARKETPLACE' && (
                <motion.div
                  key="marketplace"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full pt-24 px-4 relative flex flex-col items-center"
                >
                  <div className="relative w-full h-[65vh]">
                    <AnimatePresence>
                      {deck.map((nft, index) => (
                        <Card 
                          key={nft.id} 
                          nft={nft} 
                          index={index} 
                          onSwipe={handleSwipe} 
                          swipeSensitivity={settings.swipeSensitivity}
                        />
                      ))}
                    </AnimatePresence>
                    {deck.length === 0 && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-accent">
                        <p className="uppercase tracking-widest text-xs mb-4">No assets found</p>
                        <Button 
                          variant="outline" 
                          onClick={() => handleApplyFilters({ types: [], revenueModels: [] })}
                        >
                          Reset Filters
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Instructions */}
                  {deck.length > 0 && (
                    <div className="mt-8 text-center space-y-2 opacity-50">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                        Swipe Up for Details
                      </p>
                      <div className="flex justify-center gap-8 text-[10px] uppercase tracking-[0.2em] text-accent">
                        <span>← Skip</span>
                        <span>Save →</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {view === 'SAVED' && (
                <motion.div
                key="saved"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <SavedView savedIds={user.liked} />
              </motion.div>
              )}

              {view === 'PROFILE' && (
                <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full pt-24 px-6"
              >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-medium">Profile</h2>
                    <button onClick={() => setView('SETTINGS')} className="text-xs uppercase tracking-widest text-accent hover:text-text">
                      [ Settings ]
                    </button>
                </div>
                
                <div className="p-4 border border-border bg-secondary mb-4">
                    <p className="text-xs text-accent uppercase mb-2">Total Yield Generated</p>
                    <p className="text-2xl text-green-400">$0.00</p>
                </div>
                <div className="p-4 border border-border bg-secondary mb-6">
                    <p className="text-xs text-accent uppercase mb-2">Portfolio Value</p>
                    <p className="text-2xl text-text">$0.00</p>
                </div>
                
                <div className="space-y-3 mb-8">
                    {/* Functional Demo Button */}
                    <Button fullWidth variant="secondary" onClick={() => setView('MINT')}>
                        LIST NEW ASSET
                    </Button>
                    
                    {/* Requested Placeholder Button */}
                    <Button fullWidth variant="outline" className="opacity-75 border-dashed" onClick={handlePlaceholderSell}>
                        QUICK SELL (COMING SOON)
                    </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                    <Button variant="outline" fullWidth onClick={disconnectWallet}>DISCONNECT</Button>
                </div>
              </motion.div>
              )}

              {view === 'MINT' && (
                  <motion.div
                  key="mint"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  className="h-full absolute inset-0 bg-primary z-50"
                >
                  <MintView onCancel={() => setView('PROFILE')} onMint={handleMint} />
                </motion.div>
              )}

              {view === 'SETTINGS' && (
                  <motion.div
                  key="settings"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  className="h-full absolute inset-0 bg-primary z-50"
                >
                  <SettingsView 
                    onBack={() => setView('PROFILE')} 
                    settings={settings}
                    onUpdateSettings={(newSettings) => setSettings(prev => ({ ...prev, ...newSettings }))}
                  />
                </motion.div>
              )}
            </>
          )}

        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      {showNav && <NavBar active={view} onNavigate={setView} />}

      {/* Overlays */}
      <AnimatePresence>
        {activeNft && (
          <DetailView 
            nft={activeNft} 
            onClose={() => setActiveNft(null)} 
            onBuy={() => handleBuy(activeNft)}
            onShare={() => handleShare(activeNft)}
          />
        )}
        {isFilterOpen && (
          <FilterModal
            currentFilters={filters}
            onApply={handleApplyFilters}
            onClose={() => setIsFilterOpen(false)}
          />
        )}
      </AnimatePresence>

      <Toast 
        message={toast.message} 
        isVisible={toast.visible} 
        type={toast.type}
        onClose={() => setToast(prev => ({ ...prev, visible: false }))} 
      />

    </div>
  );
}