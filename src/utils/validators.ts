const PWD_REGEX = /^[a-zA-Z0-9!@#$%^&*()_+{}[\]:;<>,.?~\\/-]{6,}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
const NAME_REGEX = /^[A-Za-zА-Яа-яЁё0-9\s-]{2,}$/;

interface TValidatorRule {
  validator: (value: string) => boolean | string;
  message: string;
}

export const validators: Record<string, TValidatorRule | undefined> = {
  name: {
    validator: (value: string) => value && NAME_REGEX.test(value.trim()),
    message: 'Укажите корретное имя.',
  },
  email: {
    validator: (value: string) => EMAIL_REGEX.test(value.trim()),
    message: 'Укажите корректный email.',
  },
  password: {
    validator: (value: string) => PWD_REGEX.test(value.trim()),
    message: 'Укажите пароль посложнее.',
  },
};
