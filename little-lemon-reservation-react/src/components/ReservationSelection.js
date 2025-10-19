import React, { useState, useEffect } from 'react';

const ReservationSelection = ({ data, onSubmit }) => {
  const [date, setDate] = useState(data.date || '');
  const [time, setTime] = useState(data.time || '');
  const [guests, setGuests] = useState(data.guests || '');
  const [occasion, setOccasion] = useState(data.occasion || '');
  const [isFormValid, setIsFormValid] = useState(false);

  const timeSlots = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
  ];

  const occasions = [
    'Select an occasion (optional)',
    'Birthday', 'Anniversary', 'Date Night', 'Business Dinner', 'Other'
  ];

  useEffect(() => {
    setIsFormValid(date !== '' && time !== '' && guests !== '');
  }, [date, time, guests]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit({ date, time, guests, occasion });
    }
  };

  const handleTimeSelect = (selectedTime) => {
    setTime(selectedTime);
  };

  return (
    <div className="screen-container">
      <div className="progress-indicator">Step 1 of 3</div>

      <div className="screen-card">
        <h2 className="screen-title">Reserve a Table</h2>
        <p className="screen-subtitle">Select your preferred date, time, and party size</p>

        <form onSubmit={handleSubmit} className="reservation-form">
          <div className="form-group">
            <label htmlFor="date" className="form-label">
              Select Date <span className="required">*</span>
            </label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Select Time <span className="required">*</span>
            </label>
            <div className="time-slots-grid">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => handleTimeSelect(slot)}
                  className={`time-slot-button ${time === slot ? 'selected' : ''}`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="guests" className="form-label">
              Number of Guests <span className="required">*</span>
            </label>
            <select
              id="guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="form-select"
              required
            >
              <option value="">Select number of guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="occasion" className="form-label">
              Occasion
            </label>
            <select
              id="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="form-select"
            >
              {occasions.map((occ, index) => (
                <option key={index} value={index === 0 ? '' : occ}>
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className={`btn btn-primary ${!isFormValid ? 'disabled' : ''}`}
            disabled={!isFormValid}
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReservationSelection;
