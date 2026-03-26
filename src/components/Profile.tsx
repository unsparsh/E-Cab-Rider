import React from 'react';
import { Leaf, Zap, Bolt, Verified } from 'lucide-react';
import { motion } from 'motion/react';
import { UserProfile, Trip } from '../types';

interface ProfileProps {
  user: UserProfile;
  trips: Trip[];
}

export default function Profile({ user, trips }: ProfileProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      <section className="relative">
        <div className="flex flex-col gap-2">
          <h1 className="text-display-lg font-headline font-bold text-5xl -tracking-[0.04em] uppercase">{user.displayName}</h1>
          <p className="text-on-surface-variant font-label tracking-widest text-sm uppercase">{user.tier} • Member since {user.memberSince}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="bg-surface-container-low rounded-xl p-6 glow-shadow relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 text-primary/10 group-hover:text-primary/20 transition-colors">
              <Leaf size={96} fill="currentColor" />
            </div>
            <p className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-1">Total CO2 Saved</p>
            <div className="flex items-baseline gap-1">
              <span className="text-primary font-headline text-4xl font-bold">{user.totalCO2Saved}</span>
              <span className="text-on-surface-variant font-label text-sm uppercase">kg</span>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-6 glow-shadow relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 text-secondary/10 group-hover:text-secondary/20 transition-colors">
              <Zap size={96} fill="currentColor" />
            </div>
            <p className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-1">Clean Miles</p>
            <div className="flex items-baseline gap-1">
              <span className="text-secondary font-headline text-4xl font-bold">{user.cleanMiles.toLocaleString()}</span>
              <span className="text-on-surface-variant font-label text-sm uppercase">mi</span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-2xl font-bold uppercase tracking-tight">Recent Trips</h2>
          <button className="text-primary font-label text-xs uppercase tracking-widest hover:text-cyan-200 transition-all">View All</button>
        </div>
        <div className="space-y-4">
          {trips.map((trip) => (
            <div key={trip.id} className="bg-surface-container-low rounded-xl p-5 flex items-center gap-5 group hover:bg-surface-container-high transition-colors">
              <div className="w-12 h-12 rounded-full plasma-gradient flex items-center justify-center text-on-primary-fixed shadow-lg">
                <Bolt size={24} fill="currentColor" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-headline font-semibold text-lg">{trip.destination}</h3>
                    <p className="text-on-surface-variant text-xs font-label uppercase tracking-wider">{trip.timestamp}</p>
                  </div>
                  <span className="text-on-surface font-headline font-bold text-lg">${trip.cost.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-surface-container-low to-surface-container-highest rounded-2xl p-8 relative overflow-hidden border border-outline-variant/10">
        <div className="relative z-10 flex flex-col gap-4">
          <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-widest w-fit uppercase">Next Milestone</span>
          <h2 className="font-headline text-3xl font-bold uppercase leading-none">Net Zero <br/>Pioneer</h2>
          <p className="text-on-surface-variant text-sm max-w-[60%]">Save 150kg of CO2 to unlock the custom Ion Pulse vehicle skin.</p>
          <div className="w-full bg-surface-container-lowest h-2 rounded-full mt-2 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${user.milestoneProgress}%` }}
              className="h-full plasma-gradient shadow-[0_0_12px_#81ecff]"
            />
          </div>
          <p className="text-primary font-label text-xs uppercase tracking-widest font-bold">{user.milestoneProgress}% Complete</p>
        </div>
        <div className="absolute -right-12 -bottom-12 opacity-20">
          <Verified size={200} fill="currentColor" />
        </div>
      </section>
    </motion.div>
  );
}
