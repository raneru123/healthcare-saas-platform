export interface User {
  uid: string;
  email: string;
  displayName?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  email: string;
  phone: string;
  condition: string;
  lastVisit: string;
  status: 'active' | 'inactive' | 'critical';
  avatar?: string;
}

export interface AnalyticsData {
  totalPatients: number;
  activePatients: number;
  criticalPatients: number;
  newPatientsThisMonth: number;
  appointmentsToday: number;
  revenue: number;
}

export interface NotificationData {
  id: string;
  title: string;
  body: string;
  timestamp: number;
  read: boolean;
}
