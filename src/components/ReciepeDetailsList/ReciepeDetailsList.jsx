import { useParams } from "react-router-dom";
import RecipeDetails from "../RecipeDetails/RecipeDetails";
import recipes from '../../data/recipes.json'

export default function RecipeDetailsList() {
    const { recipeId} = useParams()
    // alert(recipeId)

    return (
        <RecipeDetails
            id={recipeId}
            name={recipes[recipeId - 1].name}
            category={recipes[recipeId - 1].category}
            duration={recipes[recipeId - 1].duration}
            ingredients={recipes[recipeId-1].ingredients}
            steps={recipes[recipeId-1].steps}
            // name={recipes[recipeId]}

        ></RecipeDetails>
    )
}