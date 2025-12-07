import React from 'react';
import { motion } from 'framer-motion';
import { AccountData } from '../types';

interface TAccountProps {
  account: AccountData;
  highlightSide?: 'debit' | 'credit' | null;
  showEntries?: boolean;
  animationDelay?: number;
}

const TAccount: React.FC<TAccountProps> = ({ 
  account, 
  highlightSide, 
  showEntries = false,
  animationDelay = 0
}) => {
  const formatMoney = (amount: number) => {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 0 });
  };

  return (
    <div className="w-full max-w-md bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-700">
      {/* Account Header */}
      <div className="text-center font-bold text-lg text-accounting-red mb-1 relative">
        {account.name}
        <span className="text-xs text-gray-500 font-normal absolute right-0 top-1 uppercase tracking-wider hidden sm:block">
          {account.type}
        </span>
      </div>

      {/* The T Shape */}
      <div className="relative mt-2">
        {/* Horizontal Line */}
        <div className="h-1 bg-gray-300 w-full mb-1"></div>
        
        {/* Vertical Line Container */}
        <div className="grid grid-cols-2 min-h-[120px] relative">
           {/* Vertical Line Divider */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-300 -translate-x-1/2"></div>

          {/* Left Side (Debit) */}
          <div className={`p-2 relative ${highlightSide === 'debit' ? 'bg-red-900/20' : ''} transition-colors duration-300`}>
             <div className="text-[10px] text-gray-400 uppercase text-center mb-2">Dr (Debit)</div>
             {showEntries && account.isDebit && account.entries.map((entry, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: animationDelay + 0.2 }}
                  className="flex justify-between text-sm font-mono text-gray-200"
                >
                  <div className="flex gap-2">
                    <span className="text-gray-400 text-xs">{entry.date}</span>
                    <span className="text-accounting-red font-medium">{entry.details}</span>
                  </div>
                  <span className="font-bold text-accounting-red">{formatMoney(entry.amount)}</span>
                </motion.div>
             ))}
          </div>

          {/* Right Side (Credit) */}
          <div className={`p-2 relative ${highlightSide === 'credit' ? 'bg-red-900/20' : ''} transition-colors duration-300`}>
            <div className="text-[10px] text-gray-400 uppercase text-center mb-2">Cr (Credit)</div>
            {showEntries && !account.isDebit && account.entries.map((entry, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: animationDelay + 0.4 }}
                  className="flex justify-between text-sm font-mono text-gray-200"
                >
                  <div className="flex gap-2">
                    <span className="text-gray-400 text-xs">{entry.date}</span>
                    <span className="text-accounting-red font-medium">{entry.details}</span>
                  </div>
                  <span className="font-bold text-accounting-red">{formatMoney(entry.amount)}</span>
                </motion.div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TAccount;