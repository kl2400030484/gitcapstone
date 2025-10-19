import React, { useState, useEffect } from 'react';

const CustomerDetails = ({ data, onSubmit, onBack }) => {
  const [firstName, setFirstName] = useState(data.firstName || '');
  const [lastName, setLastName] = useState(data.lastName || '');
  const [email, setEmail] = useState(data.email || '');
  const [phone, setPhone] = useState(data.phone || '');
  const [specialRequests, setSpecialRequests] = useState(data.specialRequests || '');
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    validateForm();
  }, [firstName, lastName, email, phone]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    return phone.length >= 10 && phoneRegex.test(phone);
  };

  const validateForm = () => {
    const newErrors = {};

    if (firstName.trim() === '') {
      newErrors.firstName = 'First name is required';
    }

    if (lastName.trim() === '') {
      newErrors.lastName = 'Last name is required';
    }

    if (email.trim() === '') {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (phone.trim() === '') {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validateForm();
    if (isFormValid) {
      onSubmit({ firstName, lastName, email, phone, specialRequests });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="screen-container">
      <div className="progress-indicator">Step 2 of 3</div>

      <div className="booking-summary-banner">
        <h3>Your Reservation</h3>
        <div className="summary-details">
          <span><strong>Date:</strong> {formatDate(data.date)}</span>
          <span><strong>Time:</strong> {data.time}</span>
          <span><strong>Guests:</strong> {data.guests}</span>
          {data.occasion && <span><strong>Occasion:</strong> {data.occasion}</span>}
        </div>
      </div>

      <div className="screen-card">
        <h2 className="screen-title">Your Information</h2>
        <p className="screen-subtitle">Please provide your contact details</p>

        <form onSubmit={handleSubmit} className="customer-form">
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">
              First Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              onBlur={validateForm}
              className={`form-input ${errors.firstName ? 'error' : ''}`}
              placeholder="Enter your first name"
              required
            />
            {errors.firstName && <span className="error-message">{errors.firstName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="lastName" className="form-label">
              Last Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              onBlur={validateForm}
              className={`form-input ${errors.lastName ? 'error' : ''}`}
              placeholder="Enter your last name"
              required
            />
            {errors.lastName && <span className="error-message">{errors.lastName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={validateForm}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="your.email@example.com"
              required
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone Number <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={validateForm}
              className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="(312) 555-0123"
              required
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="specialRequests" className="form-label">
              Special Requests (Optional)
            </label>
            <textarea
              id="specialRequests"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              className="form-textarea"
              placeholder="Allergies, seating preferences, celebration notes, etc."
              rows="4"
            />
          </div>

          <p className="privacy-notice">
            Your information will only be used to manage your reservation. 
            We respect your privacy and will not share your data with third parties.
          </p>

          <div className="button-group">
            <button
              type="button"
              onClick={onBack}
              className="btn btn-secondary"
            >
              Back
            </button>
            <button
              type="submit"
              className={`btn btn-primary ${!isFormValid ? 'disabled' : ''}`}
              disabled={!isFormValid}
            >
              Confirm Reservation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerDetails;
