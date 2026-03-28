import { Link } from 'react-router-dom'
import RecipeCard from '../RecipeCard/RecipeCard.jsx'
import styles from './RecipeList.module.css'

export default function RecipeList({ recipes, favorites, onToggleFavorite }) {
  return (
    <ul className={styles.list}>
      {recipes.map((recipe) => {
        const targetLink = `/recipe/${recipe.id}`

        return (
          <Link to={targetLink} key={recipe.id}>
            <li className={styles.item}>
              <RecipeCard
                recipe={recipe}
                isFavorite={favorites.includes(recipe.id)}
                onToggleFavorite={onToggleFavorite}
              />
            </li>
          </Link>
        )
      })}
    </ul>
  )
}
