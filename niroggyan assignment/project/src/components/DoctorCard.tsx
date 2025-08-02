import React from 'react';
import { Star, MapPin, Clock, Award } from 'lucide-react';
import { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
  onClick: () => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onClick }) => {
  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'busy':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'offline':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'Available Today';
      case 'busy':
        return 'Busy Today';
      case 'offline':
        return 'Offline';
      default:
        return 'Unknown';
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer transform hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <div className="relative">
          <img
            src={doctor.profileImage}
            alt={doctor.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
          />
          <div className={`absolute -bottom-1 -right-1 px-2 py-1 rounded-full text-xs font-medium border ${getAvailabilityColor(doctor.availability)}`}>
            {doctor.availability === 'available' ? '●' : doctor.availability === 'busy' ? '●' : '○'}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{doctor.name}</h3>
              <p className="text-blue-600 font-medium mb-2">{doctor.specialization}</p>
            </div>
            <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-full">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">{doctor.rating}</span>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-1 text-gray-400" />
              {doctor.location}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Award className="h-4 w-4 mr-1 text-gray-400" />
              {doctor.experience} years experience
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-1 text-gray-400" />
              {getAvailabilityText(doctor.availability)}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="text-gray-500">Consultation fee:</span>
              <span className="text-lg font-semibold text-gray-900 ml-1">${doctor.consultationFee}</span>
            </div>
            <button 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              View Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;