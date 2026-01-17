import React from 'react';
import { AppSettings } from '../types';

interface SettingsViewProps {
  onBack: () => void;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onBack, settings, onUpdateSettings }) => {
  return (
    <div className="h-full pt-20 px-6 pb-safe-bottom overflow-y-auto">
      <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="text-accent hover:text-text">← BACK</button>
          <h2 className="text-2xl font-medium">Settings</h2>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent border-b border-border pb-2">Interaction</h3>
            <div className="space-y-2 py-2">
                <div className="flex justify-between items-center">
                   <span className="text-sm">Swipe Sensitivity</span>
                   <span className="text-xs text-accent uppercase">[{settings.swipeSensitivity}%]</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={settings.swipeSensitivity} 
                  onChange={(e) => onUpdateSettings({ swipeSensitivity: parseInt(e.target.value) })}
                  className="w-full h-1 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-text [&::-webkit-slider-thumb]:rounded-full"
                />
                <p className="text-[10px] text-accent opacity-60">Higher values require less effort to swipe.</p>
            </div>
        </section>

        <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent border-b border-border pb-2">General</h3>
            <div className="flex justify-between items-center py-2">
                <span className="text-sm">Dark Mode</span>
                <span className="text-xs text-accent uppercase">[ ON ]</span>
            </div>
            <div className="flex justify-between items-center py-2">
                <span className="text-sm">Haptic Feedback</span>
                <span className="text-xs text-accent uppercase">[ ON ]</span>
            </div>
             <div className="flex justify-between items-center py-2">
                <span className="text-sm">Currency Display</span>
                <span className="text-xs text-accent uppercase">[ USD ]</span>
            </div>
        </section>

         <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent border-b border-border pb-2">Security</h3>
             <div className="flex justify-between items-center py-2">
                <span className="text-sm">Biometric Auth</span>
                <span className="text-xs text-accent uppercase">[ OFF ]</span>
            </div>
            <div className="flex justify-between items-center py-2">
                <span className="text-sm">Auto-Disconnect</span>
                <span className="text-xs text-accent uppercase">[ 15 MIN ]</span>
            </div>
        </section>

        <section className="space-y-4">
             <h3 className="text-xs font-bold uppercase tracking-widest text-accent border-b border-border pb-2">About</h3>
             <div className="py-2 text-sm text-accent">
                 Version 1.0.1 (Beta)<br/>
                 Powered by Detova Labs<br/>
                 Smart Contracts: Verified
             </div>
        </section>
      </div>
    </div>
  );
};