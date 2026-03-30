import styles from './RecipeDetails.module.css'
import { Link } from 'react-router-dom'

export default function RecipeDetails({ id, name, category, ingredients, steps, duration, image }) {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <Link to="/" className={styles.backLink}>
                    ← Back to recipes
                </Link>

                <div className={styles.hero}>
                    <img className={styles.heroImage} src={image} alt={name} />
                    <div className={styles.heroOverlay} />
                    <div className={styles.heroContent}>
                        <span className={styles.badge}>{category}</span>
                        <h1 className={styles.title}>{name}</h1>
                        <p className={styles.meta}>⏱ {duration} min</p>
                    </div>
                </div>

                <div className={styles.content}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Ingredients</h2>
                        <ul className={styles.ingredientList}>
                            {ingredients.map((ingredient, idx) => (
                                <li key={idx} className={styles.ingredientItem}>
                                    {ingredient}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Steps</h2>
                        <ol className={styles.stepList}>
                            {steps.map((step, idx) => (
                                <li key={idx} className={styles.stepItem}>
                                    <span className={styles.stepNumber}>{idx + 1}</span>
                                    <p className={styles.stepText}>{step}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>
            </div>
        </div>
    )
}
