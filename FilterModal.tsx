import React from 'react';
import { motion } from 'framer-motion';
import { FilterState, NftType, RevenueModel } from '../types';
import { Button } from './Button';

interface FilterModalProps {
  currentFilters: FilterState;
  onApply: (filters: FilterState) => void;
  onClose: () => void;
}

const NFT_TYPES: NftType[] = ['Art', 'Ticket', 'Certificate', 'Space'];
const REVENUE_MODELS: RevenueModel[] = [
  'Museum & Exhibition Display',
  'Commercial Licensing',
  'Space Rental',
  'Physical Product Revenue Share'
];

export const FilterModal: React.FC<FilterModalProps> = ({ currentFilters, onApply, onClose }) => {
  const [localFilters, setLocalFilters] = React.useState<FilterState>(currentFilters);

  const toggleType = (type: NftType) => {
    setLocalFilters(prev => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter(t => t !== type)
        : [...prev.types, type]
    }));
  };

  const toggleModel = (model: RevenueModel) => {
    setLocalFilters(prev => ({
      ...prev,
      revenueModels: prev.revenueModels.includes(model)
        ? prev.revenueModels.filter(m => m !== model)
        : [...prev.revenueModels, model]
    }));
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-50 flex flex-col bg-primary h-full w-full"
    >
      <div className="w-full flex justify-center pt-4 pb-2 bg-primary cursor-pointer" onClick={onClose}>
        <div className="w-12 h-1 bg-border rounded-full" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <h2 className="text-2xl font-medium text-text">Filter Assets</h2>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Asset Type</h3>
          <div className="flex flex-wrap gap-2">
            {NFT_TYPES.map(type => (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className={`px-4 py-2 border text-sm font-medium transition-colors ${
                  localFilters.types.includes(type)
                    ? 'bg-text text-primary border-text'
                    : 'bg-transparent text-accent border-border hover:border-accent'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Revenue Model</h3>
          <div className="flex flex-wrap gap-2">
            {REVENUE_MODELS.map(model => (
              <button
                key={model}
                onClick={() => toggleModel(model)}
                className={`px-4 py-2 border text-sm font-medium transition-colors text-left ${
                  localFilters.revenueModels.includes(model)
                    ? 'bg-text text-primary border-text'
                    : 'bg-transparent text-accent border-border hover:border-accent'
                }`}
              >
                {model}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border flex gap-3 pb-safe-bottom bg-primary">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => {
            setLocalFilters({ types: [], revenueModels: [] });
          }}
        >
          RESET
        </Button>
        <Button 
          variant="primary" 
          className="flex-[2]"
          onClick={() => onApply(localFilters)}
        >
          APPLY FILTERS
        </Button>
      </div>
    </motion.div>
  );
};