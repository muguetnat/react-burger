import { Link, useNavigate } from 'react-router-dom';

import {
  Button,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useFormWithValidation } from '@hooks/use-form-with-validation.ts';
import { usePasswordResetResetMutation } from '@services/auth//api.ts';
import styles from './pages.module.css';
import Typography from '@/components/shared/typography';
const initialValues = {
  password: '',
  token: '',
};

export const ResetPasswordPage = () => {
  const [reset, { isLoading, error }] = usePasswordResetResetMutation();
  const { values, handleChange } = useFormWithValidation(initialValues);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await reset(values).unwrap();
      if (response.success) navigate('/login');
    } catch {
      console.log(`Не удалось обновить пароль.`);
    }
  };

  if (!localStorage.getItem('haveResetToken')) {
    return null;
  }

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Typography type="medium" text="Восстановление пароля" />
        <PasswordInput
          name="password"
          placeholder="Введите новый пароль"
          value={values.password}
          onChange={handleChange}
        />
        <Input
          name="token"
          placeholder="Введите код из письма"
          value={values.token}
          onChange={handleChange}
        />

        <Button size="large" type="primary" htmlType="submit" disabled={isLoading}>
          Сохранить
        </Button>
        {error && <p className="error form-error">{JSON.stringify(error)}</p>}
        <div className={styles.footer}>
          <Typography type="inactive_color" text="Вспомнили пароль?" />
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
