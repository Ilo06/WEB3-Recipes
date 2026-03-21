import recipes from './data/recipes.json'
import styles from './App.module.css'
import RecipeList from './components/RecipeList/RecipeList.jsx'
import { useState } from 'react'

export default function App() {
  const [sortedRecipes, setSortedRecipes] = useState(recipes)
  let handleReverse = () => {
    setSortedRecipes(prev => [...prev].reverse())
  }

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase()
    setSortedRecipes(recipes.filter(recipe => recipe.name.toLowerCase().includes(searchTerm)))
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Book</h1>
        <div className={styles.control}>
          <button onClick={handleReverse}>Reverse Order</button>
          <input type="text" name="search" id="" placeholder="Search recipes..." onChange={handleSearch} />
        </div>
      </header>
      <main className={styles.main}>
        <RecipeList recipes={sortedRecipes} />
      </main>
    </div>
  )
}
