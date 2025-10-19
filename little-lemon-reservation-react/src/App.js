import React, { useState } from 'react';
import './App.css';
import ReservationSelection from './components/ReservationSelection';
import CustomerDetails from './components/CustomerDetails';
import Confirmation from './components/Confirmation';

function App() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [reservationData, setReservationData] = useState({
    date: '',
    time: '',
    guests: '',
    occasion: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    confirmationNumber: ''
  });

  const updateReservationData = (data) => {
    setReservationData(prevData => ({
      ...prevData,
      ...data
    }));
  };

  const goToScreen = (screenNumber) => {
    setCurrentScreen(screenNumber);
  };

  const generateConfirmationNumber = () => {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `LL-${year}-${randomNum}`;
  };

  const handleReservationSubmit = (data) => {
    const confirmationNum = generateConfirmationNumber();
    updateReservationData({ ...data, confirmationNumber: confirmationNum });
    goToScreen(2);
  };

  const handleCustomerSubmit = (data) => {
    updateReservationData(data);
    goToScreen(3);
  };

  const handleBack = () => {
    goToScreen(currentScreen - 1);
  };

  const handleReset = () => {
    setReservationData({
      date: '',
      time: '',
      guests: '',
      occasion: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      specialRequests: '',
      confirmationNumber: ''
    });
    setCurrentScreen(1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="logo">Little Lemon 🍋</h1>
          <p className="tagline">Chicago's Premier Mediterranean Restaurant</p>
        </div>
      </header>

      <main className="app-main">
        {currentScreen === 1 && (
          <ReservationSelection
            data={reservationData}
            onSubmit={handleReservationSubmit}
          />
        )}

        {currentScreen === 2 && (
          <CustomerDetails
            data={reservationData}
            onSubmit={handleCustomerSubmit}
            onBack={handleBack}
          />
        )}

        {currentScreen === 3 && (
          <Confirmation
            data={reservationData}
            onReset={handleReset}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Little Lemon Restaurant. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
