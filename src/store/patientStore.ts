import { create } from 'zustand';
import { Patient } from '../types';

interface PatientState {
  patients: Patient[];
  viewMode: 'grid' | 'list';
  isLoading: boolean;
  setPatients: (patients: Patient[]) => void;
  toggleViewMode: () => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
}

const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    age: 45,
    gender: 'male',
    email: 'john.doe@email.com',
    phone: '+1 234-567-8901',
    condition: 'Hypertension',
    lastVisit: '2024-03-15',
    status: 'active'
  },
  {
    id: '2',
    name: 'Jane Smith',
    age: 32,
    gender: 'female',
    email: 'jane.smith@email.com',
    phone: '+1 234-567-8902',
    condition: 'Diabetes Type 2',
    lastVisit: '2024-03-18',
    status: 'active'
  },
  {
    id: '3',
    name: 'Robert Johnson',
    age: 67,
    gender: 'male',
    email: 'robert.j@email.com',
    phone: '+1 234-567-8903',
    condition: 'Heart Disease',
    lastVisit: '2024-03-20',
    status: 'critical'
  },
  {
    id: '4',
    name: 'Emily Davis',
    age: 28,
    gender: 'female',
    email: 'emily.davis@email.com',
    phone: '+1 234-567-8904',
    condition: 'Asthma',
    lastVisit: '2024-03-10',
    status: 'inactive'
  }
];

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: mockPatients,
  viewMode: 'grid',
  isLoading: false,

  setPatients: (patients: Patient[]) => {
    set({ patients });
  },

  toggleViewMode: () => {
    set((state) => ({ 
      viewMode: state.viewMode === 'grid' ? 'list' : 'grid' 
    }));
  },

  addPatient: (patient: Patient) => {
    set((state) => ({ 
      patients: [...state.patients, patient] 
    }));
  },

  updatePatient: (id: string, updates: Partial<Patient>) => {
    set((state) => ({
      patients: state.patients.map(patient =>
        patient.id === id ? { ...patient, ...updates } : patient
      )
    }));
  },

  deletePatient: (id: string) => {
    set((state) => ({
      patients: state.patients.filter(patient => patient.id !== id)
    }));
  },
}));
