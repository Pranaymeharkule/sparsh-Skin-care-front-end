export const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9](\.?[a-zA-Z0-9_%+-])*@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

  return emailRegex.test(email);
};

export const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone); 
};

export const isValidName = (name) => {
  const nameRegex = /^[a-zA-Z\s.'-]{2,100}$/;
  return nameRegex.test(name); 
};

export const isValidPassword = (password) => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return passwordRegex.test(password);
};
