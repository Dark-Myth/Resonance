import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, BrainCircuit } from 'lucide-react';
import type { JournalEntry, ChatMessage } from '../types';

interface ActiveMemoryProps {
  entries: JournalEntry[];
  onQuery: (query: string) => Promise<string>;
}

export default function ActiveMemory({ entries, onQuery }: ActiveMemoryProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "How have I grown this week?",
    "What patterns do you see in my entries?",
    "When was I most aligned with my values?",
    "What challenges have I faced recently?"
  ];

  const handleSubmit = async (question?: string) => {
    const query = question || input;
    if (!query.trim()) return;

    const userMessage: ChatMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await onQuery(query);
      const assistantMessage: ChatMessage = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Query error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your query.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fadeIn h-[calc(100vh-14rem)] max-w-4xl mx-auto">
      <div className="h-full glass-panel rounded-3xl flex flex-col overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="p-6 border-b border-slate-300 bg-gradient-to-br from-slate-100/80 to-slate-50/80 backdrop-blur-md flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <BrainCircuit className="text-primary-600" size={24} />
              Active Memory
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
              <p className="text-xs text-slate-600 uppercase tracking-widest font-medium">
                Neural Link Active • {entries.length} Nodes
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-surface-700 scrollbar-track-transparent">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-0 animate-fadeIn" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              <div className="w-20 h-20 bg-primary-200/60 rounded-full flex items-center justify-center mb-8 ring-1 ring-primary-400/40">
                <Sparkles className="w-10 h-10 text-primary-700" />
              </div>
              <p className="text-slate-700 text-xl font-light mb-8 text-center max-w-md">
                Your journey is mapped in the stars. What patterns shall we uncover today?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSubmit(q)}
                    className="p-4 bg-slate-100/50 hover:bg-slate-100 border border-slate-300 hover:border-primary-400/60 rounded-xl text-left text-slate-700 hover:text-primary-700 text-sm transition-all duration-300 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform inline-block">
                      {q}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-6 py-4 shadow-md ${msg.role === 'user'
                    ? 'bg-primary-600 text-white rounded-br-sm shadow-primary-500/20'
                    : 'bg-slate-100/80 text-slate-900 rounded-bl-sm border border-slate-300'
                    }`}
                >
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="bg-slate-100/80 rounded-2xl rounded-bl-sm px-6 py-4 border border-slate-300">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-primary-600 rounded-full animate-bounce delay-100" />
                  <span className="w-2 h-2 bg-primary-600 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 sm:p-6 bg-gradient-to-t from-slate-50/80 to-white/80 border-t border-slate-300 backdrop-blur-xl">
          <div className="flex gap-3 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit()}
              placeholder="Ask the galaxy..."
              disabled={isLoading}
              className="flex-1 px-6 py-4 rounded-xl bg-white text-slate-900 placeholder-slate-500 border border-slate-300 focus:border-primary-500 focus:bg-slate-50 focus:outline-none transition-all disabled:opacity-50"
            />
            <button
              onClick={() => handleSubmit()}
              disabled={!input.trim() || isLoading}
              className="px-6 py-4 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-500 hover:shadow-[0_0_20px_rgba(217,119,6,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
