import { useSelector } from 'react-redux';

import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useFormWithValidation } from '@hooks/use-form-with-validation.ts';
import { selectUser } from '@services/user/slice.ts';
import { useUpdateUserMutation } from '@services/user/api';
import styles from './pages.module.css';

const initialValues = {
  name: '',
  email: '',
  password: '',
};

export const ProfileMainPage = () => {
  const user = useSelector(selectUser);
  const [update, { isLoading, error }] = useUpdateUserMutation();
  const { values, handleChange, haveChanges, reset } = useFormWithValidation(
    user ? { ...user, password: '' } : initialValues
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await update({
        ...values,
        password: values.password || '',
      }).unwrap();
      if (response.success) reset({ ...response.user, password: '' });
    } catch {}
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Input
        name="name"
        placeholder="Имя"
        value={values.name}
        onChange={handleChange}
        icon="EditIcon"
      />
      <Input
        name="email"
        placeholder="Логин"
        value={values.email}
        onChange={handleChange}
        icon="EditIcon"
        type="email"
      />
      <Input
        type="password"
        name="password"
        placeholder="Пароль"
        value={values.password}
        onChange={handleChange}
        icon="EditIcon"
      />
      {error && <p className="error form-error">{JSON.stringify(error)}</p>}
      {haveChanges && (
        <div className={styles.formButtons}>
          <Button
            size="large"
            type="secondary"
            htmlType="button"
            disabled={isLoading}
            onClick={() => {
              user && reset({ ...user, password: '' });
            }}
          >
            Отменить
          </Button>
          <Button size="medium" type="primary" htmlType="submit" disabled={isLoading}>
            Сохранить
          </Button>
        </div>
      )}
    </form>
  );
};
