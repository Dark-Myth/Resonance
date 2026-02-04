import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Sparkles, X } from 'lucide-react';

import { auth } from '../config/firebase';
import { createOrUpdateUser, getUser, saveEntry, getUserEntries, getRecentEntries } from '../services/database';
import { judgeEntry, synthesizeMemories } from '../services/ai';
import ValueSelector from '../components/ValueSelector';
import JournalInput from '../components/JournalInput';
import Timeline from '../components/Timeline';
import ActiveMemory from '../components/ActiveMemory';
import Layout from '../components/Layout';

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
          const existingUser = await getUser(currentUser.uid);
          if (existingUser && existingUser.core_values.length === 3) {
            setUser(existingUser);
            try {
              const userEntries = await getUserEntries(currentUser.uid);
              setEntries(userEntries);
              setView(userEntries.length > 0 ? 'timeline' : 'journal');
            } catch (error) {
              console.error('Error fetching entries:', error);
              setView('journal');
            }
          } else {
            setView('onboarding');
          }
        } else {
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
  }, [navigate]); // Added navigate dependency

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
      const recentEntries = await getRecentEntries(user.uid, 3);
      const recentContext = recentEntries.map(e => ({
        content: e.content_text,
        date: format(e.timestamp, 'MMM d, yyyy')
      }));

      const aiResponse = await judgeEntry(content, user.core_values, recentContext);

      const entry: Omit<JournalEntry, 'id'> = {
        uid: user.uid,
        timestamp: new Date(),
        content_text: content,
        resonance_score: aiResponse.score,
        resonance_reasoning: aiResponse.reasoning,
        media_cards: []
      };

      const entryId = await saveEntry(entry);

      const newEntry: JournalEntry = { ...entry, id: entryId };
      setEntries([newEntry, ...entries]);

      if (aiResponse.new_tags.length > 0) {
        const updatedTags = [...new Set([...user.emergent_tags, ...aiResponse.new_tags])];
        await createOrUpdateUser(user.uid, { emergent_tags: updatedTags });
        setUser({ ...user, emergent_tags: updatedTags });
      }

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
    const relevantEntries = entries.slice(0, 10).map(e => ({
      content: e.content_text,
      date: format(e.timestamp, 'MMM d, yyyy')
    }));
    return await synthesizeMemories(query, relevantEntries);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="space-y-6 text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary-400/20 blur-xl rounded-full animate-pulse" />
            <Sparkles className="w-12 h-12 text-primary-600 relative z-10 animate-bounce mx-auto" />
          </div>
          <div className="text-slate-700 text-xl font-medium animate-pulse">Initializing Resonance...</div>
        </div>
      </div>
    );
  }

  // Pass Auth User info to Layout for display if available
  const displayUser = user ? {
    ...user,
    photoURL: auth.currentUser?.photoURL,
    displayName: auth.currentUser?.displayName
  } : user;

  return (
    <>
      {displayUser && view !== 'onboarding' ? (
        <Layout user={displayUser} currentView={view as 'journal' | 'timeline' | 'memory'} onViewChange={(v) => setView(v)}>
          {view === 'journal' && <JournalInput onSave={handleSaveEntry} isSaving={isSaving} />}
          {view === 'timeline' && <Timeline entries={entries} onEntryClick={setSelectedEntry} />}
          {view === 'memory' && <ActiveMemory entries={entries} onQuery={handleQuery} />}
        </Layout>
      ) : (
        <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col justify-center items-center p-4">
          {/* Simple Header for Onboarding */}
          <header className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center pointer-events-none z-10">
            <h1 className="text-xl font-bold tracking-tight text-amber-700 pointer-events-auto">Resonance</h1>
          </header>
          <div className="max-w-md w-full">
            {view === 'onboarding' && <ValueSelector onComplete={handleValuesSelected} />}
          </div>
        </main>
      )}

      {/* Entry Detail Modal - Global Overlay */}
      {selectedEntry && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[60] p-4 sm:p-6"
          onClick={() => setSelectedEntry(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-8 max-h-[85vh] overflow-y-auto shadow-xl relative animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedEntry(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-4">
              <div>
                <div className="text-sm text-slate-600 mb-1">
                  {format(selectedEntry.timestamp, 'EEEE, MMMM d, yyyy • h:mm a')}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-700">Resonance Score</span>
                  <div className="px-3 py-1 rounded-full bg-primary-200/60 border border-primary-300/40 text-primary-700 font-bold text-lg">
                    {selectedEntry.resonance_score}%
                  </div>
                </div>
              </div>
            </div>

            <div className="prose prose-sm max-w-none mb-8">
              <p className="text-slate-800 whitespace-pre-wrap leading-relaxed text-lg font-light">
                {selectedEntry.content_text}
              </p>
            </div>

            <div className="bg-slate-50 border border-primary-200/40 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-primary-600" />
                <h3 className="text-base font-medium text-primary-700">AI Insight</h3>
              </div>
              <p className="text-slate-700 italic leading-relaxed">
                "{selectedEntry.resonance_reasoning}"
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
