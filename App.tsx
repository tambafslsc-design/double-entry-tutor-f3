import React, { useState } from 'react';
import { BookOpenText, List, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import StepVisualizer from './components/StepVisualizer';
import { TransactionScenario, LessonStep } from './types';
import { SCENARIOS } from './data/scenarios';

const App: React.FC = () => {
  const [currentScenario, setCurrentScenario] = useState<TransactionScenario>(SCENARIOS[0]);
  const [step, setStep] = useState<LessonStep>(LessonStep.ANALYSIS);

  const currentIndex = SCENARIOS.findIndex(s => s.id === currentScenario.id);

  const handleScenarioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const scenario = SCENARIOS.find(s => s.id === selectedId);
    if (scenario) {
      setCurrentScenario(scenario);
      setStep(LessonStep.ANALYSIS);
    }
  };

  const handlePrevScenario = () => {
    if (currentIndex > 0) {
      setCurrentScenario(SCENARIOS[currentIndex - 1]);
      setStep(LessonStep.ANALYSIS);
    }
  };

  const handleNextScenario = () => {
    if (currentIndex < SCENARIOS.length - 1) {
      setCurrentScenario(SCENARIOS[currentIndex + 1]);
      setStep(LessonStep.ANALYSIS);
    }
  };

  const resetToDefault = () => {
    setCurrentScenario(SCENARIOS[0]);
    setStep(LessonStep.ANALYSIS);
  };

  return (
    <div className="min-h-screen font-sans text-gray-100 bg-gray-950 flex flex-col">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-accounting-red text-white p-2 rounded-lg">
              <BookOpenText className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">T-Account<span className="text-accounting-red">Tutor</span></span>
          </div>
          
          <div className="flex items-center gap-4">
             <button 
                onClick={resetToDefault}
                className="text-sm font-medium text-gray-400 hover:text-white hidden sm:block transition-colors"
             >
                Reset Example
             </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Visualizer Area */}
          <div className="lg:col-span-8 order-2 lg:order-1">
             <StepVisualizer 
                scenario={currentScenario}
                allScenarios={SCENARIOS}
                step={step}
                setStep={setStep}
             />
          </div>

          {/* Sidebar / Generator */}
          <div className="lg:col-span-4 order-1 lg:order-2 space-y-6 lg:sticky lg:top-24 h-fit">
            
            {/* Practice Mode - Selector */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <List className="w-24 h-24" />
               </div>
               
               <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                 <Layers className="w-5 h-5 text-yellow-400" />
                 Select transaction
               </h3>

               <div className="space-y-4">
                 <div>
                   <label htmlFor="scenario-select" className="sr-only">Select Transaction</label>
                   <select
                     id="scenario-select"
                     value={currentScenario.id}
                     onChange={handleScenarioChange}
                     className="w-full bg-gray-900 border border-gray-600 text-white text-sm rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent block p-2.5"
                   >
                     {SCENARIOS.map((s) => (
                       <option key={s.id} value={s.id}>
                         {s.description.length > 50 ? s.description.substring(0, 50) + '...' : s.description}
                       </option>
                     ))}
                   </select>
                 </div>

                 {/* Navigation Buttons */}
                 <div className="flex gap-2">
                   <button
                     onClick={handlePrevScenario}
                     disabled={currentIndex === 0}
                     className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        currentIndex === 0 
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                     }`}
                   >
                     <ChevronLeft className="w-4 h-4" />
                     Previous
                   </button>
                   <button
                     onClick={handleNextScenario}
                     disabled={currentIndex === SCENARIOS.length - 1}
                     className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        currentIndex === SCENARIOS.length - 1
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                     }`}
                   >
                     Next
                     <ChevronRight className="w-4 h-4" />
                   </button>
                 </div>
               </div>
            </div>

            {/* Context Card */}
            <div className="bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-800">
               <h2 className="font-bold text-lg mb-4 text-gray-100">Scenario</h2>
               <div className="space-y-4">
                  <div>
                    <p className="text-gray-300 leading-snug">{currentScenario.description}</p>
                  </div>
               </div>
            </div>

          </div>

        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
           <p>© {new Date().getFullYear()} T-Account Tutor. Designed for accounting students.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;