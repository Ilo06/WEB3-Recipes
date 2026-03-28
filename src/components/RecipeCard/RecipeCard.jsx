import styles from './RecipeCard.module.css'

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  const handleFavClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onToggleFavorite(recipe.id)
  }

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src={recipe.image}
          alt=""
        />
        <button
          className={`${styles.favBtn} ${isFavorite ? styles.favBtnActive : ''}`}
          onClick={handleFavClick}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className={styles.body}>
        <h2 className={styles.name}>{recipe.name}</h2>
        <span className={styles.badge}>{recipe.category}</span>
        <p className={styles.duration}>{recipe.duration} min</p>
      </div>
    </article>
  )
}
