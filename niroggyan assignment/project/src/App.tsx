import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import DoctorList from './components/DoctorList';
import DoctorProfile from './components/DoctorProfile';

const AppContent: React.FC = () => {
  const { selectedDoctor } = useApp();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedDoctor ? <DoctorProfile /> : <DoctorList />}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;