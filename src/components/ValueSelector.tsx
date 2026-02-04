import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

const VALUES_LIST = [
  'Creativity', 'Logic', 'Empathy', 'Ambition',
  'Curiosity', 'Discipline', 'Freedom', 'Community',
  'Health', 'Peace', 'Adventure', 'Honesty'
];

interface ValueSelectorProps {
  onComplete: (values: string[]) => void;
}

export default function ValueSelector({ onComplete }: ValueSelectorProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleValue = (value: string) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(v => v !== value));
    } else {
      if (selected.length < 3) {
        setSelected([...selected, value]);
      }
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate a small delay for effect
    await new Promise(resolve => setTimeout(resolve, 800));
    onComplete(selected);
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fadeIn">
      <div className="glass-panel p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />

        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-500/10 mb-6 ring-1 ring-primary-500/20">
              <Sparkles className="w-6 h-6 text-primary-400" />
            </div>
            <h2 className="text-3xl font-bold text-surface-50 mb-3 tracking-tight">Core Resonance</h2>
            <p className="text-surface-400 max-w-md mx-auto leading-relaxed">
              Select <span className="text-primary-400 font-medium">3 values</span> that define your journey right now.
              These will guide the AI's analysis of your entries.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {VALUES_LIST.map(value => {
              const isSelected = selected.includes(value);
              const isDisabled = !isSelected && selected.length >= 3;

              return (
                <button
                  key={value}
                  onClick={() => toggleValue(value)}
                  disabled={isDisabled}
                  className={`
                    relative group p-4 rounded-xl text-sm font-medium transition-all duration-300 border
                    ${isSelected
                      ? 'bg-primary-500/20 border-primary-500/50 text-white shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                      : 'bg-surface-800/40 border-white/5 text-surface-400 hover:border-white/10 hover:bg-surface-800/60'
                    }
                    ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:scale-[1.02]'}
                  `}
                >
                  <span className="flex items-center justify-between">
                    {value}
                    {isSelected && (
                      <Check className="w-4 h-4 text-primary-400 animate-fadeIn" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={selected.length !== 3 || isSubmitting}
              className={`
                px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all duration-300
                ${selected.length === 3
                  ? 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-600/25 hover:shadow-primary-500/40 scale-100'
                  : 'bg-surface-800 text-surface-500 cursor-not-allowed'
                }
              `}
            >
              {isSubmitting ? 'Calibrating...' : 'Begin Journey'}
            </button>
          </div>

          <div className="text-center mt-6">
            <span className="text-xs text-surface-500 uppercase tracking-widest">
              {selected.length} / 3 Selected
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
