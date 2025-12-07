
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransactionScenario, LessonStep, AccountType } from '../types';
import TAccount from './TAccount';
import { ArrowRight, CheckCircle2, ArrowDown, ArrowDownLeft, ArrowDownRight } from 'lucide-react';

interface StepVisualizerProps {
  scenario: TransactionScenario;
  allScenarios: TransactionScenario[];
  step: LessonStep;
  setStep: (step: LessonStep) => void;
}

// Internal interface for text parts
interface Part {
    text: string;
    match?: {
        word: string;
        color: string;
        badgeConfig: {
            impact: any;
            borderColor: string;
            textColor: string;
            bg: string;
        };
    };
}

const StepVisualizer: React.FC<StepVisualizerProps> = ({ scenario, allScenarios, step, setStep }) => {
  
  const nextStep = () => {
    if (step < LessonStep.RECORD) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > LessonStep.ANALYSIS) setStep(step - 1);
  };

  const getEquationImpact = (type: AccountType, isDebit: boolean) => {
    switch (type) {
      case AccountType.ASSET:
        return { 
          label: 'Assets', 
          sign: isDebit ? '+' : '-',
          verb: isDebit ? 'increases' : 'decreases'
        };
      case AccountType.LIABILITY:
        return { 
          label: 'Liabilities', 
          sign: isDebit ? '-' : '+',
          verb: isDebit ? 'decreases' : 'increases'
        };
      default: // Capital, Revenue, Expense all affect Capital/Equity
        return { 
          label: 'Capital', 
          sign: isDebit ? '-' : '+',
          verb: isDebit ? 'decreases' : 'increases'
        };
    }
  };

  const renderHighlightedDescription = () => {
    // Calculate impacts
    const debitImpact = getEquationImpact(scenario.accountDebit.type, true);
    const creditImpact = getEquationImpact(scenario.accountCredit.type, false);

    const mainText = scenario.description;
    let refText: string | null = null;
    
    // Check for referenced transaction using index
    if (scenario.referenceIndex !== undefined && allScenarios[scenario.referenceIndex]) {
        refText = allScenarios[scenario.referenceIndex].description;
    }

    const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const getParts = (text: string): Part[] => {
        const definitions = [
          { 
            phrase: scenario.debitKeyword, 
            color: 'text-blue-300 bg-blue-900/50 border-blue-700',
            borderColor: 'border-blue-900',
            textColor: 'text-blue-200',
            badgeBg: 'bg-blue-900/80',
            impact: debitImpact 
          },
          { 
            phrase: scenario.creditKeyword, 
            color: 'text-purple-300 bg-purple-900/50 border-purple-700',
            borderColor: 'border-purple-900',
            textColor: 'text-purple-200',
            badgeBg: 'bg-purple-900/80',
            impact: creditImpact 
          }
        ];
      
        let tokens: any[] = [];

        definitions.forEach(def => {
            if (!def.phrase) return;

            // 1. Add the full phrase as a single token to support exact matches including stop words
            tokens.push({
                word: def.phrase,
                color: def.color,
                badgeConfig: {
                    impact: def.impact,
                    borderColor: def.borderColor,
                    textColor: def.textColor,
                    bg: def.badgeBg
                }
            });

            // 2. Split phrases into words to catch non-contiguous matches
            // Filter out short common words (< 3 chars) unless they are important prepositions
            const words = def.phrase.split(/\s+/).filter(w => w.length > 2 || ['on', 'to', 'in', 'by'].includes(w.toLowerCase()));
            words.forEach(w => tokens.push({ 
                word: w, 
                color: def.color,
                badgeConfig: {
                    impact: def.impact,
                    borderColor: def.borderColor,
                    textColor: def.textColor,
                    bg: def.badgeBg
                }
            }));
        });
        
        if (tokens.length === 0) return [{ text }];
      
        // Sort by length desc to handle overlapping substrings correctly (longest first)
        tokens.sort((a, b) => b.word.length - a.word.length);
    
        // Create pattern
        const pattern = new RegExp(`(${tokens.map(k => escapeRegExp(k.word)).join('|')})`, 'gi');
        
        // Split text
        const parts = text.split(pattern);
        
        // Merge logic: combine adjacent matches that share the same impact
        const mergedParts: Part[] = [];

        for (const part of parts) {
            if (!part) continue; // skip empty strings from regex split

            const lowerPart = part.toLowerCase();
            const match = tokens.find(t => t.word.toLowerCase() === lowerPart);

            if (match) {
                // Check if we can merge with previous
                const last = mergedParts[mergedParts.length - 1];
                
                // Case 1: Previous part was whitespace, and the part before that was a compatible match
                if (last && !last.match && /^\s+$/.test(last.text)) {
                    const secondLast = mergedParts[mergedParts.length - 2];
                    // Check if secondLast exists, has a match, and impacts are identical (same object reference)
                    if (secondLast && secondLast.match && secondLast.match.badgeConfig.impact === match.badgeConfig.impact) {
                         secondLast.text += last.text + part;
                         mergedParts.pop(); // Remove the standalone whitespace
                         continue;
                    }
                } 
                // Case 2: Direct adjacency (e.g., if regex splits "Word1Word2" or if tokenizer matched partials)
                else if (last && last.match && last.match.badgeConfig.impact === match.badgeConfig.impact) {
                    last.text += part;
                    continue;
                }

                mergedParts.push({ text: part, match });
            } else {
                mergedParts.push({ text: part });
            }
        }
        
        return mergedParts;
    };

    const mainParts = getParts(mainText);
    const refParts = refText ? getParts(refText) : [];

    // Combine all parts to find the global winner for each impact type
    // This ensures we only show the badge ONCE per concept (Debit/Credit), attached to the longest match.
    const allParts = [...mainParts, ...refParts];
    const impactWinners = new Map<any, Part>();

    [debitImpact, creditImpact].forEach(impact => {
         const candidates = allParts.filter(p => p.match?.badgeConfig.impact === impact);
         if (candidates.length > 0) {
             // Sort by length descending. Pick the longest text segment to attach the badge.
             const winner = candidates.sort((a, b) => b.text.length - a.text.length)[0];
             impactWinners.set(impact, winner);
         }
    });

    const renderPartList = (parts: Part[]) => {
        return parts.map((item, i) => {
           if (item.match) {
              const showBadge = impactWinners.get(item.match.badgeConfig.impact) === item;
              const { impact, borderColor, textColor, bg } = item.match.badgeConfig;
              
              if (showBadge) {
                  return (
                    <span key={i} className="inline-flex flex-col items-center align-middle mx-1.5 align-text-bottom">
                        {/* Badge */}
                        <span className={`px-2 py-0.5 mb-1 ${bg} ${textColor} border ${borderColor} rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap leading-none shadow-sm`}>
                            {impact.label} <span className={impact.sign === '+' ? 'text-green-400' : 'text-red-400'}>{impact.sign}</span>
                        </span>
                        {/* Highlighted Word/Phrase */}
                        <span className={`px-1.5 py-0.5 rounded border ${item.match.color} font-bold not-italic leading-none whitespace-pre-wrap`}>
                            {item.text}
                        </span>
                    </span>
                  );
              } else {
                  // Highlight style but no badge
                  return (
                      <span key={i} className={`mx-0.5 px-1.5 py-0.5 rounded border ${item.match.color} font-bold not-italic whitespace-pre-wrap`}>
                        {item.text}
                      </span>
                  );
              }
           }
           return <span key={i} className="leading-relaxed whitespace-pre-wrap">{item.text}</span>;
        });
    };

    if (refText) {
        return (
            <>
                <span className="leading-loose">{renderPartList(mainParts)}</span>
                <span className="block mt-6 text-gray-500 text-lg italic border-l-2 border-gray-700 pl-3 pt-1">
                    <span className="leading-loose">{renderPartList(refParts)}</span>
                </span>
            </>
        );
    }

    return <span className="leading-loose">{renderPartList(mainParts)}</span>;
  };

  const renderStepContent = () => {
    switch (step) {
      case LessonStep.ANALYSIS:
        // Calculate dynamic impacts for Step 1B display
        const debitImpact = getEquationImpact(scenario.accountDebit.type, true);
        const creditImpact = getEquationImpact(scenario.accountCredit.type, false);

        // Define generic hints
        const debitHints = [
            { label: 'Assets', sign: '+' },
            { label: 'Liabilities', sign: '-' },
            { label: 'Capital', sign: '-' }
        ];
        const creditHints = [
            { label: 'Assets', sign: '-' },
            { label: 'Liabilities', sign: '+' },
            { label: 'Capital', sign: '+' }
        ];

        return (
          <div className="space-y-12 pb-4">
            <div className="text-center border-b border-gray-800 pb-6">
               <h2 className="text-2xl font-bold text-gray-100">Step 1: Analyze the Transaction</h2>
            </div>

            {/* STEP 1A: IDENTIFY */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="space-y-6"
            >
              <h3 className="text-xl font-semibold text-gray-100">Step 1A: Identify the Impact on the Accounting Equation</h3>
              
              <div className="p-8 bg-gray-800 border border-gray-700 shadow-sm rounded-lg">
                 <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-6">Analyze Transaction Text</div>
                 <p className="text-xl text-gray-300 font-medium">
                   {renderHighlightedDescription()}
                 </p>
              </div>
            </motion.div>

            {/* STEP 1B (Formerly 1C): DECIDE */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="space-y-6 pt-8 border-t border-gray-800"
            >
              <h3 className="text-xl font-semibold text-gray-100">Step 1B: Debit or Credit?</h3>

              <div className="overflow-hidden border border-gray-700 rounded-lg shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-800 border-b border-gray-700 text-gray-300">
                      <th className="py-2 px-4 text-center w-1/2">
                        <div className="font-semibold mb-2">Account to be Debited</div>
                        
                        {/* Generic Rules List (Restored) */}
                        <div className="flex flex-wrap justify-center gap-2 opacity-90">
                           {debitHints.map((h, i) => (
                             <span key={i} className="px-2 py-1 text-xs font-bold uppercase tracking-wider rounded border bg-blue-900/30 border-blue-800 text-blue-300">
                                {h.label} <span className={h.sign === '+' ? 'text-green-400' : 'text-red-400'}>{h.sign}</span>
                             </span>
                           ))}
                        </div>
                      </th>
                      <th className="py-2 px-4 text-center w-1/2 border-l border-gray-700">
                        <div className="font-semibold mb-2">Account to be Credited</div>
                        
                        {/* Generic Rules List (Restored) */}
                        <div className="flex flex-wrap justify-center gap-2 opacity-90">
                           {creditHints.map((h, i) => (
                             <span key={i} className="px-2 py-1 text-xs font-bold uppercase tracking-wider rounded border bg-purple-900/30 border-purple-800 text-purple-300">
                                {h.label} <span className={h.sign === '+' ? 'text-green-400' : 'text-red-400'}>{h.sign}</span>
                             </span>
                           ))}
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-gray-900">
                      <td className="py-3 px-4 text-center">
                        <div className="text-2xl font-bold text-accounting-red">
                          {scenario.accountDebit.name}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center border-l border-gray-700">
                        <div className="text-2xl font-bold text-accounting-red">
                           {scenario.accountCredit.name}
                        </div>
                      </td>
                    </tr>
                    {/* New Row for Specific Impact Badges */}
                    <tr className="bg-gray-900 border-t border-gray-800">
                      <td className="py-3 px-4 text-center">
                        <div className="flex justify-center">
                          <span className="px-4 py-1.5 bg-blue-900/50 text-blue-200 border border-blue-900 rounded-full text-lg font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                            {debitImpact.label.toUpperCase()} <span className={debitImpact.sign === '+' ? 'text-green-400' : 'text-red-400'}>{debitImpact.sign}</span>
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center border-l border-gray-700">
                        <div className="flex justify-center">
                          <span className="px-4 py-1.5 bg-purple-900/50 text-purple-200 border border-purple-900 rounded-full text-lg font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                             {creditImpact.label.toUpperCase()} <span className={creditImpact.sign === '+' ? 'text-green-400' : 'text-red-400'}>{creditImpact.sign}</span>
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-yellow-900/20 border border-yellow-800 rounded-lg text-sm text-yellow-200 mb-4 whitespace-pre-line">
                <strong className="block mb-1 text-yellow-100">Mindset:</strong>
                {scenario.explanation}
              </div>
            </motion.div>
          </div>
        );

      case LessonStep.RECORD:
        return (
          <div className="space-y-8">
             <div className="text-center space-y-2">
               <h3 className="text-xl font-semibold text-gray-100">Step 2: Record in T-Accounts</h3>
               <p className="text-gray-400">Enter the date, details (the title of the corresponding account), and the amount of the transaction in each of the accounts.</p>
             </div>

             {/* Decision Table Visualization (Replicating Step 1B) */}
             <div className="max-w-4xl mx-auto bg-gray-900 border border-gray-700 rounded-lg shadow-sm relative z-10">
                <table className="w-full text-gray-200">
                  <thead>
                    <tr className="bg-gray-800 border-b border-gray-700">
                      <th className="py-3 px-4 text-center w-1/2 border-r border-gray-700">Account to be Debited</th>
                      <th className="py-3 px-4 text-center w-1/2">Account to be Credited</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {/* Debit Cell */}
                      <td className="p-4 text-center border-r border-gray-700 relative align-top h-20">
                         <div className="text-xl font-bold text-accounting-red z-10 relative">{scenario.accountDebit.name}</div>
                         
                         {/* Animated Arrow for Debit */}
                         <motion.div 
                           className="absolute left-1/2 top-10 flex flex-col items-center text-red-500 z-0"
                           initial={{ opacity: 0, height: 0 }}
                           animate={{ opacity: 1, height: 80 }}
                           transition={{ delay: 0.5, duration: 0.5 }}
                         >
                            <div className="flex-grow w-0.5 bg-red-500"></div>
                            <ArrowDown className="w-6 h-6 -mt-1 flex-shrink-0" />
                         </motion.div>
                      </td>
                      {/* Credit Cell */}
                      <td className="p-4 text-center relative align-top h-20">
                         <div className="text-xl font-bold text-accounting-red z-10 relative">{scenario.accountCredit.name}</div>
                         
                         {/* Animated Arrow for Credit */}
                         <motion.div 
                           className="absolute left-1/2 top-10 flex flex-col items-center text-red-500 z-0"
                           initial={{ opacity: 0, height: 0 }}
                           animate={{ opacity: 1, height: 80 }}
                           transition={{ delay: 2.5, duration: 0.5 }}
                         >
                            <div className="flex-grow w-0.5 bg-red-500"></div>
                            <ArrowDown className="w-6 h-6 -mt-1 flex-shrink-0" />
                         </motion.div>
                      </td>
                    </tr>
                  </tbody>
                </table>
             </div>
             
             {/* Spacing for arrows */}
             <div className="h-6"></div>

             {/* T-Accounts Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Debit Account Container - Aligned Left/Start */}
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 1.0 }} // Appears after arrow starts
                   className="flex flex-col items-center md:items-start"
                >
                  <div className="w-full max-w-md">
                    <TAccount 
                      account={scenario.accountDebit} 
                      highlightSide="debit"
                      showEntries={true}
                      animationDelay={1.5} // Entry appears after account
                    />
                  </div>
                </motion.div>

                {/* Credit Account Container - Aligned Right/End */}
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 3.0 }} // Appears after 2nd arrow
                   className="flex flex-col items-center md:items-end"
                >
                   <div className="w-full max-w-md">
                    <TAccount 
                      account={scenario.accountCredit} 
                      highlightSide="credit"
                      showEntries={true}
                      animationDelay={3.5} // Entry appears after account
                    />
                  </div>
                </motion.div>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
           <span>Step 1: Analysis</span>
           <span>Step 2: Record</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-accounting-red"
            initial={{ width: 0 }}
            animate={{ width: `${step === LessonStep.ANALYSIS ? 50 : 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 overflow-hidden min-h-[400px] flex flex-col">
         <div className="p-8 flex-grow">
            <AnimatePresence mode='wait'>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>
         </div>

         <div className="p-6 bg-gray-800 border-t border-gray-700 flex justify-between items-center sticky bottom-0 z-20">
            <button 
              onClick={prevStep}
              disabled={step === LessonStep.ANALYSIS}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                step === LessonStep.ANALYSIS
                ? 'text-gray-600 cursor-not-allowed' 
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              Back
            </button>

            <button 
              onClick={nextStep}
              disabled={step === LessonStep.RECORD}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-sm transition-all shadow-sm ${
                step === LessonStep.RECORD
                ? 'bg-green-700 text-white cursor-default'
                : 'bg-white text-black hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              {step === LessonStep.RECORD ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                </>
              ) : (
                <>
                  Next Step
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
         </div>
      </div>
    </div>
  );
};

export default StepVisualizer;
