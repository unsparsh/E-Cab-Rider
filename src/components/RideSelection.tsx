import React, { useState } from 'react';
import { Search, MapPin, SlidersHorizontal, Leaf, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Vehicle } from '../types';
import { cn } from '../lib/utils';

interface RideSelectionProps {
  vehicles: Vehicle[];
  onConfirm: (vehicle: Vehicle) => void;
}

export default function RideSelection({ vehicles, onConfirm }: RideSelectionProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(vehicles[1] || null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-full"
    >
      <div className="relative w-full h-64 rounded-3xl overflow-hidden mb-8 shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&q=80&w=1000" 
          alt="Route Map" 
          className="w-full h-full object-cover grayscale brightness-50 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
          <div>
            <p className="font-label text-xs text-primary tracking-widest uppercase mb-1">Destination</p>
            <h2 className="font-headline text-2xl font-bold tracking-tight">Financial District, SF</h2>
          </div>
          <div className="bg-surface-container-high/80 backdrop-blur-md px-4 py-2 rounded-full border border-outline-variant/20">
            <span className="font-headline text-primary font-bold">12 min</span>
          </div>
        </div>
      </div>

      <div className="mb-6 ml-2">
        <h3 className="font-headline text-3xl font-light tracking-tighter text-on-surface">
          Select <span className="text-primary font-bold">ION</span> Tier
        </h3>
        <p className="text-on-surface-variant text-sm mt-1">Sustainably sourced electric fleet.</p>
      </div>

      <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-8 -mx-6 px-6 snap-x">
        {vehicles.map((vehicle) => (
          <div 
            key={vehicle.id} 
            className="flex-none w-[280px] snap-center cursor-pointer"
            onClick={() => setSelectedVehicle(vehicle)}
          >
            <div className={cn(
              "group relative rounded-[2rem] p-6 transition-all duration-300 border shadow-lg",
              selectedVehicle?.id === vehicle.id 
                ? "bg-surface-container-high border-primary/40 scale-105" 
                : "bg-surface-container-low border-transparent hover:border-primary/30"
            )}>
              {vehicle.id === 'prime' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary-fixed px-4 py-0.5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg">
                  Recommended
                </div>
              )}
              <div className="mb-4">
                <h4 className="font-headline text-xl font-bold tracking-tight text-on-surface">{vehicle.name}</h4>
                <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.2em]">{vehicle.type} • {vehicle.seats}</p>
              </div>
              <div className="h-32 mb-4 relative flex items-center justify-center">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-full h-full object-contain drop-shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-headline text-2xl font-bold text-primary">${vehicle.price.toFixed(2)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Leaf size={14} className="text-tertiary" />
                    <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wider">{vehicle.co2Saved}kg CO2 Saved</span>
                  </div>
                </div>
                <div className="bg-surface-bright px-3 py-1 rounded-full text-[10px] font-bold text-on-surface uppercase">{vehicle.eta} MIN</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10">
          <p className="text-[10px] text-on-surface-variant uppercase font-label tracking-widest mb-2">Payment Method</p>
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-primary" />
            <span className="text-sm font-medium">**** 4242</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10">
          <p className="text-[10px] text-on-surface-variant uppercase font-label tracking-widest mb-2">Ride Impact</p>
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-tertiary" />
            <span className="text-sm font-medium">100% Electric</span>
          </div>
        </div>
      </div>

      <div className="mt-8 pb-8">
        <button 
          onClick={() => selectedVehicle && onConfirm(selectedVehicle)}
          className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary-fixed font-headline font-bold text-lg tracking-widest uppercase shadow-2xl active:scale-95 transition-all"
        >
          Confirm Ride
        </button>
      </div>
    </motion.div>
  );
}
