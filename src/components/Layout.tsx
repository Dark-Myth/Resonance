import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../config/firebase';

interface LayoutProps {
    children: ReactNode;
    user: any;
    currentView: string;
    onViewChange: (view: any) => void;
}

export default function Layout({ children, user, currentView, onViewChange }: LayoutProps) {
    const navigate = useNavigate();


    const handleSignOut = async () => {
        await auth.signOut();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-[#0A111A] text-white overflow-x-hidden relative">
            {/* Background Ambience */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-teal-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[100px]" />
            </div>

            {/* Navigation Dock */}
            <nav className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-fadeIn delay-500">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-2 rounded-2xl flex items-center gap-2 shadow-2xl">
                    <NavButton
                        active={currentView === 'journal'}
                        onClick={() => onViewChange('journal')}
                        icon={<EditIcon />}
                        label="Journal"
                    />
                    <NavButton
                        active={currentView === 'timeline'}
                        onClick={() => onViewChange('timeline')}
                        icon={<GalaxyIcon />}
                        label="Galaxy"
                    />
                    <NavButton
                        active={currentView === 'memory'}
                        onClick={() => onViewChange('memory')}
                        icon={<BrainIcon />}
                        label="Memory"
                    />
                    <div className="w-px h-8 bg-white/10 mx-2" />
                    <button
                        onClick={handleSignOut}
                        className="p-3 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all"
                        title="Sign Out"
                    >
                        <LogOutIcon />
                    </button>
                </div>
            </nav>

            {/* User Header */}
            <header className="fixed top-0 left-0 right-0 z-40 p-6 flex justify-between items-center pointer-events-none">
                <div className="pointer-events-auto">
                    <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Resonance
                    </h1>
                </div>
                <div className="pointer-events-auto flex items-center gap-3 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
                    {user.photoURL && (
                        <img src={user.photoURL} alt="User" className="w-6 h-6 rounded-full ring-2 ring-teal-500/20" />
                    )}
                    <span className="text-sm font-medium text-white/80">{user.displayName || 'Traveler'}</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 pt-24 pb-32 px-6 max-w-5xl mx-auto">
                {children}
            </main>
        </div>
    );
}

function NavButton({ active, onClick, icon, label }: any) {
    return (
        <button
            onClick={onClick}
            className={`
        relative px-6 py-3 rounded-xl flex items-center gap-2 transition-all duration-300
                ${active
                                        ? 'bg-teal-500/20 text-white shadow-[0_0_20px_rgba(20,184,166,0.2)]'
                                        : 'text-white/50 hover:text-white hover:bg-white/5'
                                }
      `}
        >
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}

// Icons
const EditIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

const GalaxyIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
);

const BrainIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const LogOutIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);
