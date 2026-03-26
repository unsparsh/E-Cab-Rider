import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { auth, db, loginWithGoogle } from './firebase';
import { UserProfile, Trip, Vehicle } from './types';
import Layout from './components/Layout';
import Login from './components/Login';
import Profile from './components/Profile';
import RideSelection from './components/RideSelection';
import LiveTrip from './components/LiveTrip';

const VEHICLES: Vehicle[] = [
  {
    id: 'solo',
    name: 'Ion Solo',
    type: 'Hatchback',
    seats: '1-2 Seats',
    price: 12.50,
    co2Saved: 1.2,
    eta: 2,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'prime',
    name: 'Ion Prime',
    type: 'Sedan',
    seats: '4 Seats',
    price: 18.90,
    co2Saved: 2.4,
    eta: 4,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'lux',
    name: 'Ion Lux',
    type: 'SUV',
    seats: '6 Seats',
    price: 26.00,
    co2Saved: 3.1,
    eta: 7,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400'
  }
];

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'ride' | 'activity' | 'wallet' | 'profile'>('profile');
  const [currentTrip, setCurrentTrip] = useState<Vehicle | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Fetch or create profile
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setProfile(userDoc.data() as UserProfile);
        } else {
          const newProfile: UserProfile = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'Alex Sterling',
            email: firebaseUser.email || '',
            photoURL: firebaseUser.photoURL || '',
            memberSince: new Date().getFullYear().toString(),
            tier: 'Elite Voyager',
            totalCO2Saved: 142,
            cleanMiles: 2840,
            nextMilestone: 'Net Zero Pioneer',
            milestoneProgress: 94.6
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), newProfile);
          setProfile(newProfile);
        }

        // Fetch trips
        const tripsQuery = query(
          collection(db, 'trips'),
          where('userId', '==', firebaseUser.uid),
          orderBy('timestamp', 'desc'),
          limit(5)
        );
        onSnapshot(tripsQuery, async (snapshot) => {
          if (snapshot.empty) {
            // Add dummy trips for demo
            const dummyTrips: Partial<Trip>[] = [
              { userId: firebaseUser.uid, destination: 'Downtown Hub', timestamp: 'Oct 24, 2023 • 14:20', cost: 24.50, vehicleType: 'Ion Prime', co2Saved: 2.4, status: 'completed' },
              { userId: firebaseUser.uid, destination: 'Skyline Terrace', timestamp: 'Oct 22, 2023 • 09:15', cost: 18.20, vehicleType: 'Ion Solo', co2Saved: 1.2, status: 'completed' },
              { userId: firebaseUser.uid, destination: 'Greenfield Park', timestamp: 'Oct 21, 2023 • 18:45', cost: 12.90, vehicleType: 'Ion Solo', co2Saved: 1.2, status: 'completed' },
              { userId: firebaseUser.uid, destination: 'Circuit District', timestamp: 'Oct 19, 2023 • 22:10', cost: 31.00, vehicleType: 'Ion Lux', co2Saved: 3.1, status: 'completed' }
            ];
            for (const trip of dummyTrips) {
              await setDoc(doc(collection(db, 'trips')), trip);
            }
          } else {
            const tripsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Trip));
            setTrips(tripsData);
          }
        });
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleConfirmRide = async (vehicle: Vehicle) => {
    if (!user) return;
    
    // In a real app, we'd create a trip document in Firestore
    // For this demo, we'll just set the current trip state
    setCurrentTrip(vehicle);
    setActiveTab('ride');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user || !profile) {
    return <Login onLogin={loginWithGoogle} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      userPhoto={profile.photoURL}
    >
      {activeTab === 'profile' && <Profile user={profile} trips={trips} />}
      {activeTab === 'ride' && (
        currentTrip ? (
          <LiveTrip vehicle={currentTrip} onCancel={() => setCurrentTrip(null)} />
        ) : (
          <RideSelection vehicles={VEHICLES} onConfirm={handleConfirmRide} />
        )
      )}
      {activeTab === 'activity' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-headline font-bold">Activity History</h2>
          <p className="text-on-surface-variant mt-2">Coming soon...</p>
        </div>
      )}
      {activeTab === 'wallet' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-headline font-bold">Wallet</h2>
          <p className="text-on-surface-variant mt-2">Coming soon...</p>
        </div>
      )}
    </Layout>
  );
}
