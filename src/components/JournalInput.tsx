import { useState, useRef, useEffect } from 'react';
import { PenLine, Highlighter, MessageSquare } from 'lucide-react';

interface ChameleonToolbarProps {
  position: { x: number; y: number };
  onHighlight: () => void;
  onComment: () => void;
}

function ChameleonToolbar({ position, onHighlight, onComment }: ChameleonToolbarProps) {
  return (
    <div
      className="absolute z-50 glass-card px-2 py-1 flex gap-1 animate-fadeIn shadow-2xl rounded-lg"
      style={{
        left: `${position.x}px`,
        top: `${position.y - 50}px`,
      }}
    >
      <button
        onClick={onHighlight}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-surface-200 hover:text-white hover:bg-white/10 rounded transition-colors"
      >
        <Highlighter size={14} className="text-primary-400" /> Highlight
      </button>
      <button
        onClick={onComment}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-surface-200 hover:text-white hover:bg-white/10 rounded transition-colors"
      >
        <MessageSquare size={14} className="text-primary-400" /> Comment
      </button>
    </div>
  );
}

interface JournalInputProps {
  onSave: (content: string) => Promise<void>;
  isSaving?: boolean;
}

export default function JournalInput({ onSave, isSaving = false }: JournalInputProps) {
  const [content, setContent] = useState('');
  const [showToolbar, setShowToolbar] = useState(false);
  const [toolbarPosition, setToolbarPosition] = useState({ x: 0, y: 0 });
  const [highlights, setHighlights] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      const selectedText = selection?.toString().trim();

      if (selectedText && selectedText.length > 0) {
        const range = selection?.getRangeAt(0);
        const rect = range?.getBoundingClientRect();

        if (rect) {
          setToolbarPosition({
            x: rect.left + rect.width / 2 - 80,
            y: rect.top + window.scrollY
          });
          setShowToolbar(true);
        }
      } else {
        setShowToolbar(false);
      }
    };

    document.addEventListener('selectionchange', handleSelection);
    return () => document.removeEventListener('selectionchange', handleSelection);
  }, []);

  const handleHighlight = () => {
    const selection = window.getSelection();
    const selectedText = selection?.toString().trim();
    if (selectedText) {
      setHighlights([...highlights, selectedText]);
    }
    setShowToolbar(false);
    // Clear selection
    window.getSelection()?.removeAllRanges();
  };

  const handleComment = () => {
    const selection = window.getSelection();
    const selectedText = selection?.toString().trim();
    if (selectedText) {
      alert(`Comment on: "${selectedText}"\n(Feature coming soon!)`);
    }
    setShowToolbar(false);
    window.getSelection()?.removeAllRanges();
  };

  const handleSave = async () => {
    if (content.trim()) {
      await onSave(content);
      setContent('');
      setHighlights([]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full animate-fadeIn pt-4">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-500/10 mb-4 ring-1 ring-primary-500/20">
          <PenLine className="w-5 h-5 text-primary-400" />
        </div>
        <h2 className="text-3xl font-bold text-surface-50">Journal your thoughts</h2>
        <p className="text-surface-400 mt-2">Select text to access analysis tools</p>
      </div>

      <div className="relative">
        {showToolbar && (
          <ChameleonToolbar
            position={toolbarPosition}
            onHighlight={handleHighlight}
            onComment={handleComment}
          />
        )}

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-600/30 to-primary-400/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative glass-panel rounded-2xl p-1 border border-white/10">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Begin writing here..."
              className="w-full text-lg text-surface-100 placeholder-surface-500 bg-surface-900/50 rounded-xl p-8 min-h-[400px] resize-none focus:outline-none focus:bg-surface-900/70 transition-colors leading-relaxed"
              style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.8' }}
            />

            <div className="absolute bottom-4 right-4 left-4 flex justify-between items-end pointer-events-none">
              <div className="text-xs text-surface-500 font-medium px-3 py-1 bg-surface-900/80 rounded-full backdrop-blur-sm pointer-events-auto">
                {content.length} characters
              </div>

              <button
                onClick={handleSave}
                disabled={!content.trim() || isSaving}
                className={`
                                    pointer-events-auto px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center gap-2
                                    ${!content.trim() || isSaving
                    ? 'bg-surface-800 text-surface-500 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-600/30 hover:scale-105'
                  }
                                `}
              >
                {isSaving ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Analysing...
                  </>
                ) : 'Analyze Resonance'}
              </button>
            </div>
          </div>
        </div>

        {highlights.length > 0 && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-slideUp">
            {highlights.map((highlight, i) => (
              <div key={i} className="glass-card p-3 rounded-xl flex items-start gap-3">
                <Highlighter className="w-4 h-4 text-primary-400 mt-1 shrink-0" />
                <div>
                  <p className="text-sm text-surface-200 line-clamp-2">"{highlight}"</p>
                  <span className="text-xs text-primary-500 mt-1 block font-medium">Highlighted</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
