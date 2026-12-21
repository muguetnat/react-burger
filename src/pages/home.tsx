import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import Typography from '@components/shared/typography';
import styles from './pages.module.css';
import { Outlet } from 'react-router-dom';

export const HomePage = (): React.JSX.Element => {
  return (
    <>
      <Typography type="large" extraClass={styles.title} text="Соберите бургер" />
      <DndProvider backend={HTML5Backend}>
        <main className={`${styles.main} pl-5 pr-5`}>
          <BurgerIngredients />
          <BurgerConstructor />
          <Outlet />
        </main>
      </DndProvider>
    </>
  );
};
