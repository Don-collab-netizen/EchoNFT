import React from 'react';
import { Button } from './Button';

export const MintView: React.FC<{ onCancel: () => void; onMint: () => void }> = ({ onCancel, onMint }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onMint();
  };

  return (
    <div className="h-full pt-20 px-6 pb-safe-bottom overflow-y-auto">
      <h2 className="text-2xl font-medium mb-6">List New Asset</h2>
      <p className="text-accent text-sm mb-8 border-l-2 border-border pl-4">
        Deploy your utility NFT to the marketplace. Authentic ownership verified via Detova Labs.
      </p>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-accent">Asset Name</label>
          <input 
            type="text" 
            placeholder="e.g. Downtown Space Lease" 
            className="w-full bg-secondary border border-border p-3 text-text focus:outline-none focus:border-accent"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-accent">Type</label>
          <select className="w-full bg-secondary border border-border p-3 text-text focus:outline-none focus:border-accent">
            <option>Space</option>
            <option>Art</option>
            <option>Ticket</option>
            <option>Certificate</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-accent">Revenue Model</label>
          <select className="w-full bg-secondary border border-border p-3 text-text focus:outline-none focus:border-accent">
            <option>Space Rental</option>
            <option>Commercial Licensing</option>
            <option>Museum & Exhibition Display</option>
            <option>Physical Product Revenue Share</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-accent">Price (USDC)</label>
          <input 
            type="number" 
            placeholder="0.00" 
            className="w-full bg-secondary border border-border p-3 text-text focus:outline-none focus:border-accent"
          />
        </div>

         <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-accent">Est. Yield (Text)</label>
          <input 
            type="text" 
            placeholder="e.g. $450/mo" 
            className="w-full bg-secondary border border-border p-3 text-text focus:outline-none focus:border-accent"
          />
        </div>

        <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-accent">Upload Visual</label>
            <div className="h-32 border border-dashed border-border flex items-center justify-center text-accent text-sm hover:bg-secondary cursor-pointer">
                [ DRAG FILE OR CLICK ]
            </div>
        </div>

        <div className="pt-4 flex gap-3">
             <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>CANCEL</Button>
             <Button type="submit" variant="primary" className="flex-[2]">DEPLOY</Button>
        </div>
      </form>
    </div>
  );
};