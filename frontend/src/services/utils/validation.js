export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateLoginForm = (values) => {
  const errors = {};
  if (!values.email) errors.email = "Email is required";
  else if (!isValidEmail(values.email)) errors.email = "Enter a valid email address";

  if (!values.password) errors.password = "Password is required";
  else if (values.password.length < 6)
    errors.password = "Password must be at least 6 characters";

  return errors;
};

export const validateRegisterForm = (values) => {
  const errors = {};
  if (!values.name || values.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters";

  if (!values.email) errors.email = "Email is required";
  else if (!isValidEmail(values.email)) errors.email = "Enter a valid email address";

  if (!values.password) errors.password = "Password is required";
  else if (values.password.length < 6)
    errors.password = "Password must be at least 6 characters";

  if (!values.confirmPassword) errors.confirmPassword = "Please confirm your password";
  else if (values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match";

  return errors;
};

export const validateVehicleForm = (values) => {
  const errors = {};
  if (!values.brand || !values.brand.trim()) errors.brand = "Brand is required";
  if (!values.model || !values.model.trim()) errors.model = "Model is required";

  if (!values.year) errors.year = "Year is required";
  else if (values.year < 1980 || values.year > new Date().getFullYear() + 1)
    errors.year = "Enter a valid year";

  if (values.price === "" || values.price === null || values.price === undefined)
    errors.price = "Price is required";
  else if (Number(values.price) <= 0) errors.price = "Price must be greater than 0";

  if (!values.fuelType) errors.fuelType = "Fuel type is required";
  if (!values.transmission) errors.transmission = "Transmission is required";

  if (values.quantity === "" || values.quantity === null || values.quantity === undefined)
    errors.quantity = "Quantity is required";
  else if (Number(values.quantity) < 0) errors.quantity = "Quantity cannot be negative";

  if (!values.imageUrl || !values.imageUrl.trim())
    errors.imageUrl = "Image URL is required";

  return errors;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;