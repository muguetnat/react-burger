import { NavLink, Outlet } from 'react-router-dom';

import styles from './pages.module.css';
import clsx from 'clsx';
import Typography from '@/components/shared/typography';
import { useLogoutMutation } from '@/services/auth/api';

export const ProfilePage = () => {
  const [logout] = useLogoutMutation();

  const menuItemClass = ({ isActive }: { isActive: boolean }) =>
    clsx(styles.link, {
      [styles.activeLink]: isActive,
      text_color_inactive: !isActive,
    });

  const handleLogout = async () => {
    await logout().unwrap();
  };

  return (
    <main className={styles.profile_page}>
      <aside className={styles.menu}>
        <nav className={styles.nav} aria-label="Навигация по личному кабинету">
          <ul className={styles.list}>
            <li>
              <NavLink to="/profile" end className={menuItemClass}>
                <Typography text="Профиль" type="medium" />
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile/orders" className={menuItemClass}>
                <Typography text="История заказов" type="medium" />
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className={clsx(styles.logoutButton, 'text_color_inactive')}
              >
                <Typography text="Выход" type="medium" />
              </button>
            </li>
          </ul>
        </nav>

        <p className={clsx(styles.hint, 'text_color_inactive')}>
          <Typography
            text="В этом разделе вы можете изменить свои персональные данные"
            type="default"
          />
        </p>
      </aside>
      <div className={styles.menu_content}>
        <Outlet />
      </div>
    </main>
  );
};
