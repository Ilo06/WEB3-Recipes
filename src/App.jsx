import recipes from './data/recipes.json'
import styles from './App.module.css'
import RecipeList from './components/RecipeList/RecipeList.jsx'
import SearchBar from './components/SearchBar/SearchBar.jsx'
import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RecipeDetailsList from './components/ReciepeDetailsList/ReciepeDetailsList.jsx'

export default function App() {

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIngredients, setSelectedIngredients] = useState([])
  const [reversed, setReversed] = useState(false)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('recipe-favorites')
    return saved ? JSON.parse(saved) : []
  })
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const handleReverse = () => {
    setReversed(prev => !prev)
  }

  const handleSearch = (term) => {
    setSearchTerm(term.toLowerCase())
  }

  const handleIngredientChange = (ingredient) => {
    setSelectedIngredients(prev =>
      prev.includes(ingredient)
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    )
  }

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => {
      const next = prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
      localStorage.setItem('recipe-favorites', JSON.stringify(next))
      return next
    })
  }

  const toggleShowFavorites = () => {
    setShowFavoritesOnly(prev => !prev)
  }

  let displayedRecipes = recipes.filter(r =>
    r.name.toLowerCase().includes(searchTerm)
  )

  if (selectedIngredients.length > 0) {
    displayedRecipes = displayedRecipes.filter(r =>
      r.ingredients.some(i => selectedIngredients.includes(i))
    )
  }

  if (showFavoritesOnly) {
    displayedRecipes = displayedRecipes.filter(r => favorites.includes(r.id))
  }

  if (reversed) {
    displayedRecipes = [...displayedRecipes].reverse()
  }

  const allIngredients = Array.from(
    new Set(recipes.flatMap(r => r.ingredients))
  )

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <div className={styles.app}>
          <header className={styles.header}>
            <div className={styles.headerTop}>
              <h1 className={styles.title}>🍳 Recipe Book</h1>

              <div className={styles.control}>
                <button
                  className={`${styles.btn} ${reversed ? styles.btnActive : ''}`}
                  onClick={handleReverse}
                >
                  ↕ Reverse
                </button>
                <button
                  className={`${styles.favFilter} ${showFavoritesOnly ? styles.favFilterActive : ''}`}
                  onClick={toggleShowFavorites}
                >
                  {showFavoritesOnly ? '❤️ Favorites' : '🤍 Favorites'}
                </button>
                <SearchBar onSearch={handleSearch} />
              </div>
            </div>

            <div className={styles.ingredientFilters}>
              {allIngredients.map(i => (
                <label
                  key={i}
                  className={`${styles.chip} ${selectedIngredients.includes(i) ? styles.chipActive : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedIngredients.includes(i)}
                    onChange={() => handleIngredientChange(i)}
                  />
                  {i}
                </label>
              ))}
            </div>
          </header>

          <main className={styles.main}>
            <p className={styles.recipeCount}>
              Showing <span>{displayedRecipes.length}</span> of {recipes.length} recipes
            </p>
            <RecipeList
              recipes={displayedRecipes}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          </main>
        </div>
      )
    },
    {
      path: '/recipe/:recipeId',
      element: <RecipeDetailsList />
    }
  ])

  return <RouterProvider router={router} />
}