import React from 'react';

const Confirmation = ({ data, onReset }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleAddToCalendar = () => {
    const eventTitle = `Dinner at Little Lemon`;
    const eventDetails = `Reservation for ${data.guests} guest(s). Confirmation: ${data.confirmationNumber}`;
    const location = '123 Mediterranean Ave, Chicago, IL 60614';

    alert(`Calendar event would be created:\n\nEvent: ${eventTitle}\nDate: ${formatDate(data.date)}\nTime: ${data.time}\nLocation: ${location}`);
  };

  return (
    <div className="screen-container">
      <div className="progress-indicator">Step 3 of 3</div>

      <div className="confirmation-container">
        <div className="success-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="40" fill="#2D5F4F"/>
            <path 
              d="M25 40L35 50L55 30" 
              stroke="white" 
              strokeWidth="4" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h2 className="confirmation-title">Reservation Confirmed!</h2>
        <p className="confirmation-subtitle">
          We look forward to serving you at Little Lemon
        </p>

        <div className="confirmation-number">
          <span className="label">Confirmation Number</span>
          <span className="number">{data.confirmationNumber}</span>
        </div>

        <div className="reservation-summary-card">
          <h3 className="summary-title">Reservation Details</h3>

          <div className="summary-row">
            <span className="summary-label">Date:</span>
            <span className="summary-value">{formatDate(data.date)}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Time:</span>
            <span className="summary-value">{data.time}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Party Size:</span>
            <span className="summary-value">{data.guests} {data.guests === '1' ? 'Guest' : 'Guests'}</span>
          </div>

          {data.occasion && (
            <div className="summary-row">
              <span className="summary-label">Occasion:</span>
              <span className="summary-value">{data.occasion}</span>
            </div>
          )}

          <div className="summary-divider"></div>

          <div className="summary-row">
            <span className="summary-label">Name:</span>
            <span className="summary-value">{data.firstName} {data.lastName}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Email:</span>
            <span className="summary-value">{data.email}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Phone:</span>
            <span className="summary-value">{data.phone}</span>
          </div>

          {data.specialRequests && (
            <>
              <div className="summary-divider"></div>
              <div className="summary-row special-requests">
                <span className="summary-label">Special Requests:</span>
                <span className="summary-value">{data.specialRequests}</span>
              </div>
            </>
          )}
        </div>

        <div className="restaurant-info-card">
          <h3 className="info-title">Little Lemon Restaurant</h3>
          <p className="info-address">
            📍 123 Mediterranean Ave, Chicago, IL 60614
          </p>
          <p className="info-phone">
            📞 (312) 555-0123
          </p>
          <p className="info-note">
            A confirmation email has been sent to {data.email}. 
            You will receive a reminder 24 hours before your reservation.
          </p>
        </div>

        <div className="confirmation-actions">
          <button 
            onClick={handleAddToCalendar}
            className="btn btn-secondary"
          >
            📅 Add to Calendar
          </button>
          <button 
            onClick={onReset}
            className="btn btn-primary"
          >
            Done
          </button>
        </div>

        <p className="thank-you-message">
          Thank you for choosing Little Lemon! We can't wait to serve you our finest Mediterranean cuisine. 🍋
        </p>
      </div>
    </div>
  );
};

export default Confirmation;
