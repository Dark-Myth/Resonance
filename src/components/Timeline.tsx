import { format } from 'date-fns';
import { Calendar, ExternalLink, Sparkles } from 'lucide-react';
import type { JournalEntry } from '../types';

interface TimelineProps {
  entries: JournalEntry[];
  onEntryClick: (entry: JournalEntry) => void;
}

export default function Timeline({ entries, onEntryClick }: TimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-fadeIn">
        <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
          <Calendar className="w-8 h-8 text-slate-500" />
        </div>
        <h3 className="text-xl font-medium text-slate-700 mb-2">No entries yet</h3>
        <p className="text-slate-600">Your journey begins with a single thought.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
      <header className="mb-8 pl-2">
        <h2 className="text-3xl font-bold text-slate-900">Your Galaxy</h2>
        <div className="flex items-center gap-2 mt-2 text-slate-600 text-sm">
          <span className="w-2 h-2 rounded-full bg-primary-600"></span>
          {entries.length} reflections captured
        </div>
      </header>

      <div className="relative border-l border-slate-300 ml-4 md:ml-6 space-y-12">
        {entries.map((entry, index) => (
          <div
            key={entry.id || index}
            className="relative pl-8 md:pl-12 group"
            onClick={() => onEntryClick(entry)}
          >
            {/* Timeline node */}
            <div className="absolute left-[-5px] top-6 w-2.5 h-2.5 rounded-full bg-slate-400 border border-slate-100 group-hover:bg-primary-600 group-hover:scale-125 transition-all duration-300 z-10" />

            <div className="glass-card rounded-2xl p-6 cursor-pointer transform group-hover:-translate-y-1 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-600 font-mono">
                    {format(entry.timestamp, 'MMM d')}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-400" />
                  <span className="text-sm text-slate-500">
                    {format(entry.timestamp, 'yyyy')}
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary-200/60 border border-primary-300/40 group-hover:border-primary-400/60 transition-colors">
                  <Sparkles size={12} className="text-primary-600" />
                  <span className="text-xs font-bold text-primary-700">
                    {entry.resonance_score}%
                  </span>
                </div>
              </div>

              <p className="text-slate-700 line-clamp-3 mb-6 leading-relaxed">
                {entry.content_text}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-300">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  {/* Placeholder for tags if we had them in the entry object directly */}
                  <span className="italic">AI Analyzed</span>
                </div>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Read Reflection <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
