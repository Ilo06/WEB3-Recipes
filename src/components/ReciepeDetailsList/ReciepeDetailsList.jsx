import { useParams, Link } from "react-router-dom";
import RecipeDetails from "../RecipeDetails/RecipeDetails";
import recipes from '../../data/recipes.json'

export default function RecipeDetailsList() {
    const { recipeId } = useParams()

    const recipe = recipes.find(r => r.id === recipeId) || recipes[recipeId - 1]

    return (
        <RecipeDetails
            id={recipe.id}
            name={recipe.name}
            category={recipe.category}
            duration={recipe.duration}
            ingredients={recipe.ingredients}
            steps={recipe.steps}
            image={recipe.image}
        />
    )
}