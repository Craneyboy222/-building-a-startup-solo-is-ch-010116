export function useValidation() {
  const validateEmail = (email: string): string | null => {
    const regex = /^\S+@\S+\.\S+$/;
    return regex.test(email) ? null : 'Invalid email format';
  };

  const validatePassword = (password: string): string | null => {
    return password.length >= 8 ? null : 'Password must be at least 8 characters';
  };

  return { validateEmail, validatePassword };
}