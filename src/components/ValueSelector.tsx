import { useState } from 'react';

const PRESET_VALUES = [
  'Creativity', 'Health', 'Kindness', 'Courage', 'Wisdom',
  'Authenticity', 'Growth', 'Connection', 'Adventure', 'Peace',
  'Discipline', 'Joy', 'Impact', 'Freedom', 'Gratitude'
];

interface ValueSelectorProps {
  onComplete: (values: string[]) => void;
}

export default function ValueSelector({ onComplete }: ValueSelectorProps) {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [customValue, setCustomValue] = useState('');

  const toggleValue = (value: string) => {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter(v => v !== value));
    } else if (selectedValues.length < 3) {
      setSelectedValues([...selectedValues, value]);
    }
  };

  const addCustomValue = () => {
    if (customValue.trim() && selectedValues.length < 3 && !selectedValues.includes(customValue.trim())) {
      setSelectedValues([...selectedValues, customValue.trim()]);
      setCustomValue('');
    }
  };

  const handleSubmit = () => {
    if (selectedValues.length === 3) {
      onComplete(selectedValues);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A111A] flex items-center justify-center p-6 text-white">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-white via-teal-200 to-white/70 bg-clip-text text-transparent">
            Welcome to Resonance
          </h1>
          <p className="text-xl text-white/60 font-light">Choose 3 core values that matter most to you</p>
          <div className="mt-4 inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm">
            <span className="text-teal-400 font-bold">{selectedValues.length}</span>/3 selected
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {PRESET_VALUES.map(value => {
            const isSelected = selectedValues.includes(value);
            const isDisabled = !isSelected && selectedValues.length >= 3;

            return (
              <button
                key={value}
                onClick={() => toggleValue(value)}
                disabled={isDisabled}
                className={`
                  relative px-4 py-4 rounded-2xl font-medium transition-all duration-300 transform border
                  ${isSelected
                    ? 'bg-teal-500/20 border-teal-500/50 text-white scale-105 shadow-[0_0_20px_rgba(20,184,166,0.3)]'
                    : isDisabled
                      ? 'bg-white/5 border-white/5 text-white/20 cursor-not-allowed'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20 hover:scale-105 hover:text-white'
                  }
                `}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="mb-10">
          <div className="flex gap-3">
            <input
              type="text"
              value={customValue}
              onChange={(e) => setCustomValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomValue()}
              placeholder="Or add your own value..."
              disabled={selectedValues.length >= 3}
              className="flex-1 px-6 py-4 rounded-2xl bg-white/5 text-white placeholder-white/30 border border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:outline-none transition-all disabled:opacity-50"
            />
            <button
              onClick={addCustomValue}
              disabled={!customValue.trim() || selectedValues.length >= 3}
              className="px-8 py-4 rounded-2xl bg-white/10 text-white border border-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              Add
            </button>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={selectedValues.length !== 3}
          className="w-full py-5 rounded-2xl bg-white text-teal-900 font-bold text-lg hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-teal-900/20"
        >
          Begin Your Journey
        </button>
      </div>
    </div>
  );
}
