import recipes from './data/recipes.json'
import styles from './App.module.css'
import RecipeList from './components/RecipeList/RecipeList.jsx'
import { useState } from 'react'

export default function App() {
  const [sortedRecipes, setSortedRecipes] = useState(recipes)
  let handleReverse = () => {
    setSortedRecipes(prev => [...prev].reverse())
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Book</h1>
        <button onClick={handleReverse}>Reverse Order</button>
      </header>
      <main className={styles.main}>
        <RecipeList recipes={sortedRecipes} />
      </main>
    </div>
  )
}
