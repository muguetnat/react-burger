import { selectedIngredient } from '@/services/ingredients/slice';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Typography from '@components/shared/typography';

import NutricientsItem from './nutricients-item';
import Modal from '../modals/modal';
import { useDispatch } from 'react-redux';

import styles from './burger-ingredients.module.css';
import { selectIngredient } from '@/services/ingredients/slice';

export default function IngredientDetails() {
  const ingredient = useSelector(selectedIngredient);

  const dispatch = useDispatch();
  const { image, name, calories, proteins, fat, carbohydrates } = ingredient || {};
  const navigate = useNavigate();

  function handleCloseIngredientDetails() {
    dispatch(selectIngredient(null));
    navigate(-1);
  }

  if (!ingredient) return null;

  return (
    <Modal onClose={handleCloseIngredientDetails} title="Детали ингредиента">
      <div className={styles.details_container}>
        <img src={image} className={styles.image} alt={`изображение ${name}`} />
        <Typography type="default" extraClass={styles.name} text={name || ''} />
        <div className={styles.nutricients}>
          <NutricientsItem type="calories" amount={calories || 0} />
          <NutricientsItem type="proteins" amount={proteins || 0} />
          <NutricientsItem type="fat" amount={fat || 0} />
          <NutricientsItem type="carbohydrates" amount={carbohydrates || 0} />
        </div>
      </div>
    </Modal>
  );
}
