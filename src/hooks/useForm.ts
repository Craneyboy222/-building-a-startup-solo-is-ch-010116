import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
}

export function useForm<T>(initialValues: T, validate: (values: T) => Partial<Record<keyof T, string>>) {
  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
  });

  const handleChange = (key: keyof T, value: any) => {
    setFormState((prev) => ({
      ...prev,
      values: { ...prev.values, [key]: value },
    }));
  };

  const handleSubmit = (callback: () => void) => {
    const validationErrors = validate(formState.values);
    setFormState((prev) => ({ ...prev, errors: validationErrors }));

    if (Object.keys(validationErrors).length === 0) {
      callback();
    }
  };

  return { formState, handleChange, handleSubmit };
}