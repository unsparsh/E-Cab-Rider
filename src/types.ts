export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  memberSince: string;
  tier: string;
  totalCO2Saved: number;
  cleanMiles: number;
  nextMilestone: string;
  milestoneProgress: number;
}

export interface Trip {
  id: string;
  userId: string;
  destination: string;
  pickupPoint: string;
  timestamp: string;
  cost: number;
  vehicleType: string;
  co2Saved: number;
  status: 'completed' | 'in-transit' | 'requested';
}

export interface Vehicle {
  id: string;
  name: string;
  type: string;
  seats: string;
  price: number;
  co2Saved: number;
  eta: number;
  image: string;
}
