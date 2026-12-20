import { Link } from 'react-router-dom';

import {
  Button,
  Input,
  EmailInput,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useFormWithValidation } from '@hooks/use-form-with-validation.ts';
import { useRegisterMutation } from '@services/auth/api.js';
import styles from './pages.module.css';
import Typography from '@/components/shared/typography';
const initialValues = {
  name: '',
  email: '',
  password: '',
};

export const RegisterPage = () => {
  const [register, { isLoading, error }] = useRegisterMutation();

  const { values, handleChange } = useFormWithValidation(initialValues);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await register(values);
  };

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Typography type="medium" text="Регистрация" />
        <Input
          name="name"
          placeholder="Имя"
          value={values.name}
          onChange={handleChange}
        />
        <EmailInput
          name="email"
          placeholder="E-mail"
          value={values.email}
          onChange={handleChange}
        />
        <PasswordInput
          name="password"
          placeholder="Пароль"
          value={values.password}
          onChange={handleChange}
        />
        <Button size="large" type="primary" htmlType="submit" disabled={isLoading}>
          Зарегистрироваться
        </Button>
        {error && <p className="error form-error">{JSON.stringify(error)}</p>}
        <div className={styles.footer}>
          <Typography type="inactive_color" text="Уже зарегистрированы?" />
          <Link to="/login">
            <Typography
              type="inactive_color"
              text="Войти"
              extraClass={styles.blue_text}
            />
          </Link>
        </div>
      </form>
    </main>
  );
};
