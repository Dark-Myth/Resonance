import { format } from 'date-fns';
import type { JournalEntry } from '../types';

interface TimelineProps {
  entries: JournalEntry[];
  onEntryClick: (entry: JournalEntry) => void;
}

export default function Timeline({ entries, onEntryClick }: TimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-fadeIn">
        <div className="w-24 h-24 mb-6 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
          <span className="text-4xl">✨</span>
        </div>
        <h3 className="text-2xl font-light text-white mb-2">Your galaxy awaits</h3>
        <p className="text-white/40">Write your first entry to seed the cosmos.</p>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-light text-white tracking-wide mb-2">Your Galaxy</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-transparent mx-auto rounded-full" />
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent transform -translate-x-1/2" />

        {/* Entries */}
        <div className="space-y-24">
          {entries.map((entry, index) => {
            const opacity = Math.max(0.4, entry.resonance_score / 100);
            const size = Math.min(Math.max(entry.content_text.length / 10, 40), 120);
            const isLeft = index % 2 === 0;

            return (
              <div
                key={entry.id}
                className={`relative flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Content card */}
                <div className={`w-5/12 ${isLeft ? 'text-right pr-12' : 'text-left pl-12'}`}>
                  <button
                    onClick={() => onEntryClick(entry)}
                    className="group w-full text-left relative"
                  >
                    <div className="absolute inset-0 bg-white/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="flex items-center gap-2 mb-3 opacity-60">
                        <span className="text-xs uppercase tracking-widest font-medium text-teal-300">
                          {format(entry.timestamp, 'MMM d')}
                        </span>
                        <span className="text-white/20">•</span>
                        <span className="text-xs text-white/40">
                          {format(entry.timestamp, 'h:mm a')}
                        </span>
                      </div>

                      <div className="text-white/80 text-sm leading-relaxed line-clamp-3 mb-4 font-light">
                        {entry.content_text}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"
                            style={{ width: `${entry.resonance_score}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-white/50">{entry.resonance_score}%</span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Star Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <button
                    onClick={() => onEntryClick(entry)}
                    className="relative group focus:outline-none"
                  >
                    <div
                      className="absolute inset-0 rounded-full bg-teal-500 blur-xl transition-all duration-500 group-hover:opacity-100"
                      style={{ opacity: opacity * 0.5, transform: 'scale(1.5)' }}
                    />
                    <div
                      className="relative rounded-full bg-gradient-to-br from-white to-teal-200 shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        width: `${size * 0.6}px`,
                        height: `${size * 0.6}px`,
                        opacity: Math.max(0.6, opacity)
                      }}
                    />
                  </button>
                </div>

                {/* Spacer */}
                <div className="w-5/12" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
