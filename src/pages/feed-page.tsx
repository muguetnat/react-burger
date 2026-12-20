import Typography from '@/components/shared/typography';
import styles from './pages.module.css';

export function FeedPage() {
  return (
    <Typography
      text="Страница находится в разработке"
      type="default"
      extraClass={styles.page}
    />
  );
}
