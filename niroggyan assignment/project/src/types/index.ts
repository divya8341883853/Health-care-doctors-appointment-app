export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  profileImage: string;
  availability: 'available' | 'busy' | 'offline';
  rating: number;
  experience: number;
  location: string;
  bio: string;
  education: string[];
  languages: string[];
  consultationFee: number;
  availableSlots: TimeSlot[];
}

export interface TimeSlot {
  date: string;
  times: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface AppContextType {
  doctors: Doctor[];
  appointments: Appointment[];
  selectedDoctor: Doctor | null;
  setSelectedDoctor: (doctor: Doctor | null) => void;
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}