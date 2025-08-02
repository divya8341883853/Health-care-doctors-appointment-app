import { Doctor, TimeSlot } from '../types';

const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const today = new Date();
  
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    const times = [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
    ];
    
    slots.push({
      date: date.toISOString().split('T')[0],
      times: times.filter(() => Math.random() > 0.3) // Randomly available slots
    });
  }
  
  return slots;
};

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    profileImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 'available',
    rating: 4.8,
    experience: 12,
    location: 'New York Medical Center',
    bio: 'Dr. Sarah Johnson is a board-certified cardiologist with over 12 years of experience in treating cardiovascular diseases. She specializes in preventive cardiology and non-invasive cardiac procedures.',
    education: ['Harvard Medical School', 'Johns Hopkins Residency'],
    languages: ['English', 'Spanish'],
    consultationFee: 200,
    availableSlots: generateTimeSlots()
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Dermatologist',
    profileImage: 'https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 'available',
    rating: 4.9,
    experience: 8,
    location: 'Downtown Skin Clinic',
    bio: 'Dr. Michael Chen is a renowned dermatologist specializing in cosmetic and medical dermatology. He has extensive experience in treating skin conditions and aesthetic procedures.',
    education: ['Stanford Medical School', 'UCSF Dermatology Residency'],
    languages: ['English', 'Mandarin'],
    consultationFee: 180,
    availableSlots: generateTimeSlots()
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrician',
    profileImage: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 'busy',
    rating: 4.7,
    experience: 15,
    location: 'Children\'s Hospital',
    bio: 'Dr. Emily Rodriguez is a dedicated pediatrician with 15 years of experience caring for children from infancy through adolescence. She focuses on preventive care and childhood development.',
    education: ['Yale Medical School', 'Boston Children\'s Hospital Residency'],
    languages: ['English', 'Spanish', 'Portuguese'],
    consultationFee: 150,
    availableSlots: generateTimeSlots()
  },
  {
    id: '4',
    name: 'Dr. David Thompson',
    specialization: 'Orthopedic Surgeon',
    profileImage: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 'available',
    rating: 4.6,
    experience: 20,
    location: 'Sports Medicine Institute',
    bio: 'Dr. David Thompson is an experienced orthopedic surgeon specializing in sports medicine and joint replacement. He has treated numerous professional athletes and complex orthopedic cases.',
    education: ['UCLA Medical School', 'Mayo Clinic Orthopedic Residency'],
    languages: ['English'],
    consultationFee: 250,
    availableSlots: generateTimeSlots()
  },
  {
    id: '5',
    name: 'Dr. Lisa Park',
    specialization: 'Neurologist',
    profileImage: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 'available',
    rating: 4.9,
    experience: 10,
    location: 'Neuroscience Center',
    bio: 'Dr. Lisa Park is a neurologist with expertise in treating neurological disorders including epilepsy, migraines, and movement disorders. She is known for her compassionate patient care.',
    education: ['Columbia Medical School', 'NYU Neurology Residency'],
    languages: ['English', 'Korean'],
    consultationFee: 220,
    availableSlots: generateTimeSlots()
  },
  {
    id: '6',
    name: 'Dr. James Wilson',
    specialization: 'Internal Medicine',
    profileImage: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=400',
    availability: 'offline',
    rating: 4.5,
    experience: 18,
    location: 'General Hospital',
    bio: 'Dr. James Wilson is an internist with 18 years of experience in primary care and internal medicine. He focuses on comprehensive adult healthcare and chronic disease management.',
    education: ['University of Pennsylvania', 'Jefferson Medical College Residency'],
    languages: ['English'],
    consultationFee: 175,
    availableSlots: generateTimeSlots()
  }
];