import React from 'react';
import { Bolt, History, Wallet, User, Menu } from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'ride' | 'activity' | 'wallet' | 'profile';
  setActiveTab: (tab: 'ride' | 'activity' | 'wallet' | 'profile') => void;
  userPhoto?: string;
}

export default function Layout({ children, activeTab, setActiveTab, userPhoto }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-on-surface pb-32">
      <header className="fixed top-0 w-full z-50 glass-panel flex justify-between items-center px-6 h-16 shadow-lg">
        <div className="flex items-center gap-4">
          <button className="text-primary active:scale-95 transition-transform">
            <Menu size={24} />
          </button>
          <span className="font-headline tracking-widest uppercase text-primary font-bold text-xl">
            ION VELOCITY
          </span>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/20 overflow-hidden">
          <img 
            src={userPhoto || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100"} 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      <main className="pt-24 px-6 max-w-2xl mx-auto">
        {children}
      </main>

      <nav className="fixed bottom-0 w-full z-50 rounded-t-3xl border-t border-neutral-800/20 glass-panel flex justify-around items-center pt-3 pb-6 px-4">
        <button 
          onClick={() => setActiveTab('ride')}
          className={cn(
            "flex flex-col items-center justify-center transition-all active:scale-90 duration-200",
            activeTab === 'ride' ? "text-primary bg-primary/10 rounded-full px-4 py-1" : "text-neutral-500 hover:text-cyan-200"
          )}
        >
          <Bolt size={20} fill={activeTab === 'ride' ? "currentColor" : "none"} />
          <span className="font-body text-[10px] font-medium uppercase tracking-widest mt-1">Ride</span>
        </button>
        <button 
          onClick={() => setActiveTab('activity')}
          className={cn(
            "flex flex-col items-center justify-center transition-all active:scale-90 duration-200",
            activeTab === 'activity' ? "text-primary bg-primary/10 rounded-full px-4 py-1" : "text-neutral-500 hover:text-cyan-200"
          )}
        >
          <History size={20} />
          <span className="font-body text-[10px] font-medium uppercase tracking-widest mt-1">Activity</span>
        </button>
        <button 
          onClick={() => setActiveTab('wallet')}
          className={cn(
            "flex flex-col items-center justify-center transition-all active:scale-90 duration-200",
            activeTab === 'wallet' ? "text-primary bg-primary/10 rounded-full px-4 py-1" : "text-neutral-500 hover:text-cyan-200"
          )}
        >
          <Wallet size={20} />
          <span className="font-body text-[10px] font-medium uppercase tracking-widest mt-1">Wallet</span>
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={cn(
            "flex flex-col items-center justify-center transition-all active:scale-90 duration-200",
            activeTab === 'profile' ? "text-primary bg-primary/10 rounded-full px-4 py-1" : "text-neutral-500 hover:text-cyan-200"
          )}
        >
          <User size={20} fill={activeTab === 'profile' ? "currentColor" : "none"} />
          <span className="font-body text-[10px] font-medium uppercase tracking-widest mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
}
