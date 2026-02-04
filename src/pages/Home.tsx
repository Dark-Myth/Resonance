import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { auth } from '../config/firebase';
import { createOrUpdateUser, getUser, saveEntry, getUserEntries, getRecentEntries } from '../services/database';
import { judgeEntry, synthesizeMemories } from '../services/ai';
import { format } from 'date-fns';
import ValueSelector from '../components/ValueSelector';
import JournalInput from '../components/JournalInput';
import Timeline from '../components/Timeline';
import ActiveMemory from '../components/ActiveMemory';

import type { User, JournalEntry } from '../types';

type View = 'onboarding' | 'journal' | 'timeline' | 'memory';

export default function Home() {
  const navigate = useNavigate();
  const [view, setView] = useState<View>('onboarding');
  const [user, setUser] = useState<User | null>(null);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      try {
        if (currentUser) {
          // User is signed in
          const existingUser = await getUser(currentUser.uid);
          if (existingUser && existingUser.core_values.length === 3) {
            setUser(existingUser);
            try {
              const userEntries = await getUserEntries(currentUser.uid);
              setEntries(userEntries);
              setView(userEntries.length > 0 ? 'timeline' : 'journal');
            } catch (error) {
              console.error('Error fetching entries:', error);
              // Fallback if index is missing or other error: just show journal
              setView('journal');
            }
          } else {
            // User signed in but profile not complete (onboarding)
            setView('onboarding');
          }
        } else {
          // User not signed in -> Redirect to login
          navigate('/login');
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        navigate('/login');
      } finally {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleValuesSelected = async (values: string[]) => {
    const currentUid = auth.currentUser?.uid;
    if (!currentUid) {
      alert('Session expired. Please sign in again.');
      navigate('/login');
      return;
    }

    const newUser: User = {
      uid: currentUid,
      email: auth.currentUser?.email || '',
      core_values: values,
      emergent_tags: [],
      createdAt: new Date()
    };

    await createOrUpdateUser(currentUid, newUser);
    setUser(newUser);
    setView('journal');
  };

  const handleSaveEntry = async (content: string) => {
    if (!user) return;

    setIsSaving(true);
    try {
      // Get recent entries for context
      const recentEntries = await getRecentEntries(user.uid, 3);
      const recentContext = recentEntries.map(e => ({
        content: e.content_text,
        date: format(e.timestamp, 'MMM d, yyyy')
      }));

      // Get AI judgment
      const aiResponse = await judgeEntry(content, user.core_values, recentContext);

      // Save to database
      const entry: Omit<JournalEntry, 'id'> = {
        uid: user.uid,
        timestamp: new Date(),
        content_text: content,
        resonance_score: aiResponse.score,
        resonance_reasoning: aiResponse.reasoning,
        media_cards: []
      };

      const entryId = await saveEntry(entry);

      // Update local state
      const newEntry: JournalEntry = { ...entry, id: entryId };
      setEntries([newEntry, ...entries]);

      // Update user tags if needed
      if (aiResponse.new_tags.length > 0) {
        const updatedTags = [...new Set([...user.emergent_tags, ...aiResponse.new_tags])];
        await createOrUpdateUser(user.uid, { emergent_tags: updatedTags });
        setUser({ ...user, emergent_tags: updatedTags });
      }

      // Show success and navigate to timeline
      setTimeout(() => {
        setView('timeline');
      }, 1000);

    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Failed to save entry. Please check your API keys in .env file.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleQuery = async (query: string): Promise<string> => {
    if (!user) return 'Please log in first.';

    // Get last 10 entries for context
    const relevantEntries = entries.slice(0, 10).map(e => ({
      content: e.content_text,
      date: format(e.timestamp, 'MMM d, yyyy')
    }));

    return await synthesizeMemories(query, relevantEntries);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-teal-950 to-black flex items-center justify-center">
        <div className="space-y-4 text-center">
          <div className="text-white text-2xl animate-pulse">Loading your galaxy...</div>
          <div className="flex justify-center gap-2">
            <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Navigation */}
      {user && view !== 'onboarding' && (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Resonance</h1>
            <div className="flex gap-2">

              <button
                onClick={() => setView('journal')}
                className={`px-4 py-2 rounded-lg transition-all ${view === 'journal'
                  ? 'bg-white text-teal-900'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
              >
                Write
              </button>
              <button
                onClick={() => setView('timeline')}
                className={`px-4 py-2 rounded-lg transition-all ${view === 'timeline'
                  ? 'bg-white text-teal-900'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
              >
                Galaxy
              </button>
              <button
                onClick={() => setView('memory')}
                className={`px-4 py-2 rounded-lg transition-all ${view === 'memory'
                  ? 'bg-white text-teal-900'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
              >
                Memory
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Content */}
      <div className={user && view !== 'onboarding' ? 'pt-20' : ''}>
        {view === 'onboarding' && (
          <ValueSelector onComplete={handleValuesSelected} />
        )}
        {view === 'journal' && (
          <JournalInput onSave={handleSaveEntry} isSaving={isSaving} />
        )}
        {view === 'timeline' && (
          <Timeline entries={entries} onEntryClick={setSelectedEntry} />
        )}
        {view === 'memory' && (
          <ActiveMemory entries={entries} onQuery={handleQuery} />
        )}
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6"
          onClick={() => setSelectedEntry(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-sm text-gray-500 mb-2">
                  {format(selectedEntry.timestamp, 'EEEE, MMMM d, yyyy • h:mm a')}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Resonance:</span>
                  <span className="text-2xl font-bold text-teal-600">{selectedEntry.resonance_score}%</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="prose max-w-none mb-6">
              <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                {selectedEntry.content_text}
              </p>
            </div>

            <div className="bg-teal-50 rounded-xl p-4">
              <div className="text-sm font-medium text-teal-900 mb-2">AI Insight</div>
              <p className="text-sm text-teal-800">
                {selectedEntry.resonance_reasoning}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
