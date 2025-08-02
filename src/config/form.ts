/* Form configuration */

export const FORM_VALIDATION_RULES = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  password: {
    required: true,
    minLength: 8,
    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
  },
  userName: {
    required: true,
    minLength: 3
  }
};

export function validateFormField(fieldName: string, value: any) {
  // Logic to validate form fields using the above rules
}
