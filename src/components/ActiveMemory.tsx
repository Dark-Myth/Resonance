import { useState } from 'react';
import type { JournalEntry, ChatMessage } from '../types';

interface ActiveMemoryProps {
  entries: JournalEntry[];
  onQuery: (query: string) => Promise<string>;
}

export default function ActiveMemory({ entries, onQuery }: ActiveMemoryProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
    <div className="animate-fadeIn h-[calc(100vh-12rem)]">
      <div className="h-full bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/5 bg-white/5 backdrop-blur-md">
          <h2 className="text-2xl font-light text-white tracking-wide">Active Memory</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <p className="text-xs text-white/40 uppercase tracking-widest font-medium">Online • {entries.length} Nodes Connected</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-0 animate-fadeIn" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              <div className="w-20 h-20 bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mb-8 animate-pulse">
                <span className="text-4xl">🧠</span>
              </div>
              <p className="text-white/60 text-xl font-light mb-8">What patterns should we explore today?</p>
              <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSubmit(q)}
                    className="p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-xl text-left text-white/70 text-sm transition-all duration-300"
                  >
                    {q}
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
                  className={`max-w-[80%] rounded-2xl px-6 py-4 shadow-lg ${msg.role === 'user'
                      ? 'bg-teal-600/80 backdrop-blur-md text-white rounded-br-none'
                      : 'bg-white/10 backdrop-blur-md text-white/90 rounded-bl-none border border-white/5'
                    }`}
                >
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="bg-white/5 rounded-2xl rounded-bl-none px-6 py-4 border border-white/5">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce delay-100" />
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-6 bg-white/5 border-t border-white/5 backdrop-blur-md">
          <div className="flex gap-4 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit()}
              placeholder="Ask the galaxy..."
              disabled={isLoading}
              className="flex-1 px-6 py-4 rounded-xl bg-black/20 text-white placeholder-white/20 border border-white/5 focus:border-white/20 focus:bg-black/30 focus:outline-none transition-all disabled:opacity-50"
            />
            <button
              onClick={() => handleSubmit()}
              disabled={!input.trim() || isLoading}
              className="px-8 py-4 rounded-xl bg-white text-teal-900 font-bold hover:bg-teal-50 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
