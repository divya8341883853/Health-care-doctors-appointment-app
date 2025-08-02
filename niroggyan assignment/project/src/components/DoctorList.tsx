import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import DoctorCard from './DoctorCard';
import { Filter, Users } from 'lucide-react';

const DoctorList: React.FC = () => {
  const { doctors, searchQuery, setSelectedDoctor } = useApp();

  const filteredDoctors = useMemo(() => {
    if (!searchQuery.trim()) return doctors;
    
    const query = searchQuery.toLowerCase();
    return doctors.filter(doctor => 
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialization.toLowerCase().includes(query) ||
      doctor.location.toLowerCase().includes(query)
    );
  }, [doctors, searchQuery]);

  const specializations = useMemo(() => {
    const specs = [...new Set(doctors.map(doctor => doctor.specialization))];
    return specs.sort();
  }, [doctors]);

  const availabilityStats = useMemo(() => {
    const stats = doctors.reduce((acc, doctor) => {
      acc[doctor.availability] = (acc[doctor.availability] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return stats;
  }, [doctors]);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {searchQuery ? `Search Results (${filteredDoctors.length})` : 'Our Doctors'}
            </h2>
            <p className="text-gray-600">
              {searchQuery 
                ? `Showing results for "${searchQuery}"`
                : 'Find and book appointments with qualified healthcare professionals'
              }
            </p>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="text-gray-600">Available ({availabilityStats.available || 0})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span className="text-gray-600">Busy ({availabilityStats.busy || 0})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-gray-600">Offline ({availabilityStats.offline || 0})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-900">Specializations</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {specializations.map((spec) => {
            const count = doctors.filter(doctor => doctor.specialization === spec).length;
            return (
              <button
                key={spec}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
              >
                {spec} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Doctor Cards */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-12">
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No doctors found</h3>
          <p className="text-gray-600">
            {searchQuery 
              ? 'Try adjusting your search criteria or browse all doctors.'
              : 'No doctors are currently available.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onClick={() => setSelectedDoctor(doctor)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorList;