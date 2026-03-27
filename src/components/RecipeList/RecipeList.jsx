import { Link } from 'react-router-dom'
import RecipeCard from '../RecipeCard/RecipeCard.jsx'
import styles from './RecipeList.module.css'

export default function RecipeList({ recipes }) {
  return (
    <ul className={styles.list}>
      {recipes.map((recipe) => {
        const targetLink = `/recipe/${recipe.id}`

        return (
          <Link to={targetLink}>
            <li key={recipe.id} className={styles.item}>
              <RecipeCard recipe={recipe} />
            </li>
          </Link>
        )
      })}
    </ul>
  )
}
