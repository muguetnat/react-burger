import { Link, useLocation, useNavigate, type Location } from 'react-router-dom';

import {
  Button,
  EmailInput,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useFormWithValidation } from '@hooks/use-form-with-validation.ts';
import { useLoginMutation } from '@services/auth/api.js';
import styles from './pages.module.css';
import Typography from '@/components/shared/typography';

const initialValues = {
  email: '',
  password: '',
};

interface TLocationState {
  from?: Location;
}

export const LoginPage = () => {
  const [login, { isLoading, error }] = useLoginMutation();
  const { values, handleChange } = useFormWithValidation(initialValues);
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as TLocationState | null)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await login(values).unwrap();
      navigate(from, { replace: true });
    } catch {}
  };

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Typography type="medium" text="Вход" />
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
          Войти
        </Button>
        {error && <p className="error form-error">{error}</p>}
        <div className={styles.footer}>
          <Typography type="inactive_color" text="Вы - новый пользователь?" />
          <Link to="/register">
            <Typography
              type="inactive_color"
              text="Зарегистрироваться"
              extraClass={styles.blue_text}
            />
          </Link>
        </div>
        <div className={styles.footer}>
          <Typography type="inactive_color" text="Забыли пароль?" />
          <Link to="/forgot-password">
            <Typography
              type="inactive_color"
              text="Восстановить пароль"
              extraClass={styles.blue_text}
            />
          </Link>
        </div>
      </form>
    </main>
  );
};
