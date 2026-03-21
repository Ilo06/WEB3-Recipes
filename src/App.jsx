import recipes from './data/recipes.json'
import styles from './App.module.css'
import RecipeList from './components/RecipeList/RecipeList.jsx'
import SearchBar from './components/SearchBar/SearchBar.jsx'
import { useState } from 'react'

export default function App() {
  const [sortedRecipes, setSortedRecipes] = useState(recipes)

  const handleReverse = () => {
    setSortedRecipes(prev => [...prev].reverse())
  }

  const handleSearch = (searchTerm) => {
    const term = searchTerm.toLowerCase()
    setSortedRecipes(
      recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(term)
      )
    )
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Book</h1>

        <div className={styles.control}>
          <button onClick={handleReverse}>Reverse Order</button>
          <SearchBar onSearch={handleSearch} />
        </div>

      </header>

      <main className={styles.main}>
        <RecipeList recipes={sortedRecipes} />
      </main>
    </div>
  )
}