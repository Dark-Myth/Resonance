import { useState, useRef, useEffect } from 'react';

interface ChameleonToolbarProps {
  position: { x: number; y: number };
  onHighlight: () => void;
  onComment: () => void;
}

function ChameleonToolbar({ position, onHighlight, onComment }: ChameleonToolbarProps) {
  return (
    <div
      className="absolute z-50 bg-gray-900 rounded-lg shadow-2xl px-2 py-1 flex gap-1 animate-fadeIn"
      style={{
        left: `${position.x}px`,
        top: `${position.y - 50}px`,
      }}
    >
      <button
        onClick={onHighlight}
        className="px-3 py-1.5 text-sm text-white hover:bg-white/10 rounded transition-colors"
      >
        ✨ Highlight
      </button>
      <button
        onClick={onComment}
        className="px-3 py-1.5 text-sm text-white hover:bg-white/10 rounded transition-colors"
      >
        💭 Comment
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
            x: rect.left + rect.width / 2 - 100,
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
  };

  const handleComment = () => {
    const selection = window.getSelection();
    const selectedText = selection?.toString().trim();
    if (selectedText) {
      alert(`Comment on: "${selectedText}"\n(Full commenting feature coming soon!)`);
    }
    setShowToolbar(false);
  };

  const handleSave = async () => {
    if (content.trim()) {
      await onSave(content);
      setContent('');
      setHighlights([]);
    }
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-light text-white tracking-wide">What's on your mind?</h2>
        <p className="text-white/40 mt-3 font-light">Select text to access tools</p>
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
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-2xl">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Begin writing..."
              className="w-full h-96 text-lg text-white placeholder-white/20 bg-transparent resize-none focus:outline-none leading-relaxed"
              style={{ fontFamily: 'Georgia, serif' }}
            />

            {highlights.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">Highlights</p>
                <div className="flex flex-wrap gap-2">
                  {highlights.map((highlight, i) => (
                    <span key={i} className="px-2 py-1 bg-teal-500/20 text-teal-200 rounded text-sm border border-teal-500/20">
                      {highlight.substring(0, 50)}{highlight.length > 50 ? '...' : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/10">
              <div className="text-sm text-white/30">
                {content.length} characters
              </div>
              <button
                onClick={handleSave}
                disabled={!content.trim() || isSaving}
                className="px-8 py-3 bg-white text-teal-900 rounded-xl font-bold hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg shadow-teal-500/20"
              >
                {isSaving ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-teal-900 border-t-transparent rounded-full animate-spin"></span>
                    Analyzing...
                  </span>
                ) : 'Save & Analyze'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
