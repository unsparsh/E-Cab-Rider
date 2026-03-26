import React from 'react';
import { Navigation, Zap, Star, MessageSquare, Shield, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Vehicle } from '../types';

interface LiveTripProps {
  vehicle: Vehicle;
  onCancel: () => void;
}

export default function LiveTrip({ vehicle, onCancel }: LiveTripProps) {
  return (
    <div className="relative h-screen w-full -mx-6 -mt-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&q=80&w=1000" 
          className="w-full h-full object-cover filter grayscale contrast-125 brightness-50"
          alt="Map"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 map-gradient-overlay pointer-events-none"></div>
      </div>

      <div className="absolute top-24 left-6 z-10 flex flex-col gap-4">
        <div className="glass-panel p-4 rounded-xl border border-outline-variant/15 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Navigation size={20} fill="currentColor" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Destination</p>
            <p className="font-headline text-lg tracking-tight">The Presidio, SF</p>
          </div>
        </div>
      </div>

      <div className="absolute top-24 right-6 z-20">
        <div className="glass-panel px-4 py-2 rounded-full border border-primary/30 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#81ecff]"></div>
          <span className="font-manrope text-[10px] font-bold uppercase tracking-[0.2em] text-primary">In Transit</span>
        </div>
      </div>

      <section className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-lg z-30">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-panel p-6 rounded-[2rem] border border-outline-variant/10 glow-shadow flex flex-col gap-6"
        >
          <div className="flex justify-between items-end">
            <div className="flex flex-col">
              <span className="font-manrope text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Estimated Arrival</span>
              <div className="flex items-baseline gap-2">
                <h2 className="font-headline text-5xl font-bold tracking-tighter text-primary">12</h2>
                <span className="font-headline text-2xl font-medium text-primary-dim uppercase">min</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={18} className="text-secondary" fill="currentColor" />
                <span className="font-headline text-xl font-bold">84%</span>
              </div>
              <div className="w-24 h-1 bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full w-[84%] plasma-gradient shadow-lg"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-7 bg-surface-container-low p-4 rounded-2xl flex items-center gap-4">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" 
                  alt="Driver" 
                  className="w-14 h-14 rounded-2xl object-cover grayscale brightness-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 bg-surface-bright border border-outline-variant/20 px-1.5 py-0.5 rounded-lg flex items-center gap-1">
                  <Star size={10} className="text-primary" fill="currentColor" />
                  <span className="text-[10px] font-bold">4.9</span>
                </div>
              </div>
              <div className="flex flex-col overflow-hidden">
                <h3 className="font-headline text-lg font-bold truncate">Marcus V.</h3>
                <p className="font-manrope text-[10px] text-on-surface-variant uppercase tracking-wider">Top Rated Pro</p>
              </div>
            </div>
            <div className="col-span-5 bg-surface-container-low p-4 rounded-2xl flex flex-col justify-center">
              <h4 className="font-headline text-xs font-bold text-secondary uppercase tracking-tighter truncate">{vehicle.name}</h4>
              <p className="font-manrope text-[10px] text-on-surface-variant leading-tight">Electric Blue</p>
              <p className="font-headline text-xs font-bold mt-1">ION-77X</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-[3] plasma-gradient text-on-primary-fixed h-14 rounded-full font-headline font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <MessageSquare size={18} />
              Contact Driver
            </button>
            <button className="flex-1 bg-surface-container-high text-on-surface h-14 rounded-full flex items-center justify-center active:scale-95 transition-transform border border-outline-variant/10">
              <Shield size={20} />
            </button>
            <button 
              onClick={onCancel}
              className="flex-1 bg-error-container/20 text-error h-14 rounded-full flex items-center justify-center active:scale-95 transition-transform border border-error/10"
            >
              <X size={20} />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
