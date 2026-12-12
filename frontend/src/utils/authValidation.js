const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAuthForm(values, mode) {
  const errors = {};
  const email = values.email.trim();

  // Name validation
  if (mode === "register") {
    const name = values.name.trim();

    if (!name) {
      errors.name = "Please enter your full name.";
    } else if (name.length < 2) {
      errors.name = "Name must contain at least 2 characters.";
    } else if (name.length > 100) {
      errors.name = "Name cannot exceed 100 characters.";
    }
  }

  // Email validation
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 254) {
    errors.email = "Email address is too long.";
  }

  // Password validation
  if (!values.password) {
    errors.password = "Please enter your password.";
  } else if (mode === "register" && values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  // Password confirmation
  if (mode === "register") {
    if (!values.confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (values.password !== values.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
  }

  return errors;
}