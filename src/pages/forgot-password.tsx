import { Link, useNavigate } from 'react-router-dom';

import { Button, EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useFormWithValidation } from '@hooks/use-form-with-validation.ts';
import { usePasswordResetMutation } from '@services/auth//api.ts';
import styles from './pages.module.css';
import Typography from '@/components/shared/typography';

const initialValues = {
  email: '',
};

export const ForgotPasswordPage = () => {
  const [reset, { isLoading, error }] = usePasswordResetMutation();
  const { values, handleChange } = useFormWithValidation(initialValues);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await reset({ email: values.email }).unwrap();
      if (response.success) {
        localStorage.setItem('haveResetToken', 'true');
        navigate('/reset-password');
      }
    } catch {
      console.log(`Не удалось сбросить пароль`);
    }
  };

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Typography type="medium" text="Восстановление пароля" />
        <EmailInput
          name="email"
          placeholder="Укажите е-mail"
          value={values.email}
          onChange={handleChange}
        />
        <Button size="large" type="primary" htmlType="submit" disabled={isLoading}>
          Восстановить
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
