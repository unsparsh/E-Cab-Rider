import React from 'react';
import { Bolt, Fingerprint, Smile, Mail, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden bg-background">
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[100px]"></div>
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549239120-2721ce3d59ee?ixlib=rb-4.0.3&auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-20 grayscale mix-blend-overlay"
        ></div>
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10 flex flex-col items-center"
      >
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Bolt className="text-primary" size={40} />
            <h1 className="text-4xl font-headline font-black tracking-tighter text-on-background">IONIC</h1>
          </div>
          <p className="text-on-surface-variant font-label text-sm tracking-[0.2em] uppercase">Electric Mobility Excellence</p>
        </header>

        <section className="w-full glass-panel rounded-[2rem] p-8 plasma-glow border border-primary/10">
          <div className="mb-8">
            <h2 className="text-2xl font-headline font-bold text-white mb-1">Welcome back</h2>
            <p className="text-on-surface-variant font-body text-sm">Sign in to your premium account</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="block font-label text-xs font-semibold text-primary uppercase tracking-widest px-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Mail className="text-outline group-focus-within:text-primary transition-colors" size={20} />
                </div>
                <input 
                  className="w-full bg-surface-container-lowest border-none rounded-full py-4 pl-12 pr-6 text-on-surface placeholder:text-outline/50 focus:ring-1 focus:ring-primary/40 transition-all font-body text-sm"
                  placeholder="name@premium.com"
                  type="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-label text-xs font-semibold text-primary uppercase tracking-widest px-1">Security Key</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Lock className="text-outline group-focus-within:text-primary transition-colors" size={20} />
                </div>
                <input 
                  className="w-full bg-surface-container-lowest border-none rounded-full py-4 pl-12 pr-6 text-on-surface placeholder:text-outline/50 focus:ring-1 focus:ring-primary/40 transition-all font-body text-sm"
                  placeholder="••••••••••••"
                  type="password"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button className="text-xs font-label text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest">Forgot Password?</button>
            </div>

            <button 
              onClick={onLogin}
              className="w-full bg-gradient-to-r from-primary to-secondary text-on-primary-fixed font-headline font-bold py-5 rounded-full shadow-[0_8px_24px_rgba(0,227,253,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-lg tracking-tight"
            >
              LOGIN WITH GOOGLE
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-outline-variant/15 text-center">
            <p className="text-on-surface-variant font-body text-sm">New to the network?</p>
            <button className="mt-2 text-primary font-headline font-medium hover:underline">Apply for membership</button>
          </div>
        </section>

        <footer className="mt-12 flex flex-col items-center gap-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center border border-outline-variant/10 hover:border-primary/40 transition-colors cursor-pointer group">
              <Fingerprint className="text-on-surface-variant group-hover:text-primary transition-colors" size={20} />
            </div>
            <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center border border-outline-variant/10 hover:border-primary/40 transition-colors cursor-pointer group">
              <Smile className="text-on-surface-variant group-hover:text-primary transition-colors" size={20} />
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-outline uppercase tracking-[0.3em] font-label">
            <span>Encrypted Session</span>
            <span className="w-1 h-1 bg-primary rounded-full animate-pulse"></span>
            <span>Node 0812-QX</span>
          </div>
        </footer>
      </motion.main>
      <div className="fixed bottom-10 right-10 opacity-10 pointer-events-none select-none">
        <h3 className="font-headline font-black text-8xl text-primary leading-none rotate-90 origin-bottom-right">GENESIS</h3>
      </div>
    </div>
  );
}
