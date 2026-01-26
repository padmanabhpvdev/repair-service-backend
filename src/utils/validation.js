const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

const validatePassword = (password) => {
  return password.length >= 6;
};

const validateBookingData = (data) => {
  const errors = [];

  if (!data.serviceType) errors.push('Service type is required');
  if (!data.bookingDate) errors.push('Booking date is required');
  if (!data.vehicleType) errors.push('Vehicle type is required');
  if (!data.timeSlot) errors.push('Time slot is required');

  return errors;
};

module.exports = {
  validateEmail,
  validatePhone,
  validatePassword,
  validateBookingData
};