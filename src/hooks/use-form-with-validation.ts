import { useState, type ChangeEvent, useCallback } from 'react';

import { validators } from '@utils/validators.ts';

export type TErrors<T> = Record<keyof T, boolean>;

export function useFormWithValidation<T extends Record<string, unknown>>(
  initialValues: T
) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<TErrors<T>>(() => initErrors(initialValues));
  const [savedValues, setSavedValues] = useState<T>(initialValues);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const value = input.value;
    const name = input.name;

    const newValues = {
      ...values,
      [name]: value,
    };

    setValues(newValues);

    const newErrors = validateForm(newValues);

    setErrors(newErrors);
  }

  const haveChanges = (Object.keys(savedValues) as Array<keyof T>).some(
    (key) => values[key] !== savedValues[key]
  );

  const reset = useCallback(
    (newValues: T = savedValues) => {
      setValues(newValues);
      setSavedValues(newValues);
    },
    [savedValues]
  );

  return { values, handleChange, errors, haveChanges, reset };
}

function initErrors<T extends Record<string, unknown>>(formValues: T): TErrors<T> {
  return (Object.keys(formValues) as Array<keyof T>).reduce((errors, fieldName) => {
    errors[fieldName] = false;
    return errors;
  }, {} as TErrors<T>);
}

function validateForm<T extends Record<string, unknown>>(formValues: T): TErrors<T> {
  const nextErrors = {} as TErrors<T>;

  for (const [fieldName, fieldValue] of Object.entries(formValues) as Array<
    [keyof T, T[keyof T]]
  >) {
    const normalizedValue =
      typeof fieldValue === 'string' ? fieldValue.trim() : fieldValue;
    const isEmptyValue = normalizedValue === '' || normalizedValue === undefined;

    const validatorEntry = validators[fieldName as string];

    const isFieldValid = isEmptyValue
      ? false
      : Boolean(validatorEntry?.validator(String(normalizedValue)) ?? true);

    nextErrors[fieldName] = isFieldValid;
  }

  return nextErrors;
}
