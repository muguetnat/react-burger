import { useNavigate, useParams } from 'react-router-dom';

import Typography from '@components/shared/typography';

import NutricientsItem from './nutricients-item';
import Modal from '../modals/modal';

import styles from './burger-ingredients.module.css';
import { useGetIngredientsQuery } from '@/services/api';

export default function IngredientDetails() {
  const navigate = useNavigate();
  const { data: ingredients = []} = useGetIngredientsQuery();

  const { id } = useParams();
  const ingredient = ingredients.find(i => i._id === id);

  function handleCloseIngredientDetails() {
    navigate('/', {replace: true});
  }

  if (!ingredient) return null;
  const { image, name, calories, proteins, fat, carbohydrates } = ingredient || {};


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
