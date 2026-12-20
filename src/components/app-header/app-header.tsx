import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon,
} from '@krgaa/react-developer-burger-ui-components';

import styles from './app-header.module.css';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

export const AppHeader = (): React.JSX.Element => {
  const linkColor = ({ isActive }: { isActive: boolean }) =>
    clsx(styles.link, { [styles.link_active]: isActive });

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          <NavLink to="/" className={linkColor}>
            <BurgerIcon type="primary" />
            <p className="text text_type_main-default ml-2">Конструктор</p>
          </NavLink>
          <NavLink to="/feed" className={linkColor}>
            <ListIcon type="primary" />
            <p className="text text_type_main-default ml-2">Лента заказов</p>
          </NavLink>
        </div>
        <div className={styles.logo}>
          <Logo />
        </div>
        <NavLink to="/profile" className={linkColor}>
          <ProfileIcon type="primary" />
          <p className="text text_type_main-default ml-2">Личный кабинет</p>
        </NavLink>
      </nav>
    </header>
  );
};
