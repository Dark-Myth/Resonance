import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, BookOpen, Activity, BrainCircuit } from 'lucide-react';
import { auth } from '../config/firebase';
import type { User } from '../types/index';

// Extend the User type to include optional auth properties for display
interface DisplayUser extends User {
    photoURL?: string | null;
    displayName?: string | null;
}

interface LayoutProps {
    children: ReactNode;
    user: DisplayUser;
    currentView: 'journal' | 'timeline' | 'memory';
    onViewChange: (view: 'journal' | 'timeline' | 'memory') => void;
}

export default function Layout({ children, user, currentView, onViewChange }: LayoutProps) {
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await auth.signOut();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 overflow-x-hidden relative selection:bg-primary-200 selection:text-primary-900">
            {/* Background Ambience */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-amber-200/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-orange-200/15 rounded-full blur-[100px]" />
            </div>

            {/* Navigation Dock */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slideUp">
                <div className="glass-panel p-2 rounded-2xl flex items-center gap-2 shadow-2xl shadow-black/50">
                    <NavButton
                        active={currentView === 'journal'}
                        onClick={() => onViewChange('journal')}
                        icon={<BookOpen size={20} />}
                        label="Journal"
                    />
                    <NavButton
                        active={currentView === 'timeline'}
                        onClick={() => onViewChange('timeline')}
                        icon={<Activity size={20} />}
                        label="Galaxy"
                    />
                    <NavButton
                        active={currentView === 'memory'}
                        onClick={() => onViewChange('memory')}
                        icon={<BrainCircuit size={20} />}
                        label="Memory"
                    />

                    <div className="w-px h-8 bg-slate-300 mx-2" />

                    <button
                        onClick={handleSignOut}
                        className="p-3 rounded-xl hover:bg-amber-100 text-slate-500 hover:text-slate-700 transition-all duration-300"
                        title="Sign Out"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            {/* User Header */}
            <header className="fixed top-0 left-0 right-0 z-40 p-6 flex justify-between items-center pointer-events-none">
                <div className="pointer-events-auto">
                    <h1 className="text-xl font-bold tracking-tight text-amber-700">
                        Resonance
                    </h1>
                </div>
                <div className="pointer-events-auto flex items-center gap-3 glass-panel px-4 py-2 rounded-full">
                    {user.photoURL && (
                        <img src={user.photoURL} alt="User" className="w-6 h-6 rounded-full ring-2 ring-primary-300/50" />
                    )}
                    <span className="text-sm font-medium text-slate-700">{user.displayName || 'Traveler'}</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 container mx-auto px-4 pt-24 pb-32 max-w-5xl">
                {children}
            </main>
        </div>
    );
}

function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: ReactNode; label: string }) {
    return (
        <button
            onClick={onClick}
            className={`
        relative px-6 py-3 rounded-xl flex items-center gap-2 transition-all duration-300
        ${active
                    ? 'bg-primary-200/60 text-primary-700 shadow-[0_0_20px_rgba(245,158,11,0.2)] ring-1 ring-primary-400/40'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100/50'
                }
      `}
        >
            {icon}
            <span className={`text-sm font-medium ${active ? 'opacity-100' : 'hidden sm:block'}`}>
                {label}
            </span>
        </button>
    );
}
