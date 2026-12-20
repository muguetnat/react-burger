import Typography from '@/components/shared/typography';
import styles from './pages.module.css';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className={styles.not_found_page}>
      <Typography text="Такой страницы не существует" type="default" />

      <Link to="/">
        <Typography text="Перейти на главную" type="inactive_color" />
      </Link>
    </div>
  );
}
