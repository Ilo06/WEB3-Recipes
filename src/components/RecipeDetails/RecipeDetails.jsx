import styles from './RecipeDetails.module.css'

export default function RecipeDetails({id, name, category, ingredients, steps, duration, image}) {
    return(
        <section className='section'>
            <h2>{id}</h2>
            <h3>{name}</h3>
            <h4>{category}</h4>
            <h4>{duration} mn</h4>

            <div className="ingredients">
                {ingredients.map((ingredient)=> (
                    <p>{ingredient}</p>
                )
                )}
            </div>
            <div className="ingredients">
                {steps.map((step)=> (
                    <p>{step}</p>
                )
                )}
            </div>

        </section>
    )    
}
