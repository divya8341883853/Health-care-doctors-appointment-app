import React, { useState } from 'react';
import { ArrowLeft, Star, MapPin, Award, Languages, GraduationCap, Calendar, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BookingModal from './BookingModal';

const DoctorProfile: React.FC = () => {
  const { selectedDoctor, setSelectedDoctor } = useApp();
  const [showBookingModal, setShowBookingModal] = useState(false);

  if (!selectedDoctor) return null;

  const handleBack = () => {
    setSelectedDoctor(null);
  };

  const getAvailableSlots = () => {
    return selectedDoctor.availableSlots.filter(slot => slot.times.length > 0).slice(0, 5);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={handleBack}
        className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors group"
      >
        <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to doctors
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            <img
              src={selectedDoctor.profileImage}
              alt={selectedDoctor.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            
            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedDoctor.name}</h1>
                  <p className="text-xl text-blue-600 font-semibold mb-3">{selectedDoctor.specialization}</p>
                  <div className="flex items-center space-x-1 mb-4">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-lg font-medium text-gray-700">{selectedDoctor.rating}</span>
                    <span className="text-gray-500">rating</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-1">Consultation Fee</p>
                  <p className="text-3xl font-bold text-gray-900">${selectedDoctor.consultationFee}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">About</h3>
                <p className="text-gray-600 leading-relaxed">{selectedDoctor.bio}</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Education</h3>
                <div className="space-y-3">
                  {selectedDoctor.education.map((edu, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <GraduationCap className="h-5 w-5 text-blue-600" />
                      <span className="text-gray-700">{edu}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Available Slots</h3>
                <div className="grid gap-4">
                  {getAvailableSlots().map((slot) => (
                    <div key={slot.date} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-gray-900">
                          {new Date(slot.date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {slot.times.slice(0, 6).map((time) => (
                          <span 
                            key={time}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-200"
                          >
                            <Clock className="h-3 w-3 mr-1" />
                            {time}
                          </span>
                        ))}
                        {slot.times.length > 6 && (
                          <span className="text-sm text-gray-500">+{slot.times.length - 6} more</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-700">{selectedDoctor.location}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-700">{selectedDoctor.experience} years experience</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Languages className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-700">{selectedDoctor.languages.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowBookingModal(true)}
                disabled={selectedDoctor.availability === 'offline'}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:transform-none"
              >
                {selectedDoctor.availability === 'offline' ? 'Currently Offline' : 'Book Appointment'}
              </button>

              {selectedDoctor.availability === 'busy' && (
                <p className="text-center text-sm text-yellow-600">
                  Doctor is busy today, but you can book for tomorrow or later
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {showBookingModal && (
        <BookingModal
          doctor={selectedDoctor}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  );
};

export default DoctorProfile;