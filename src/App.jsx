import { useState } from "react";
import { useRecipes } from "./hooks/useRecipes";
import { useFavourites } from "./hooks/useFavourites";
import RecipeCard from "./components/RecipeCard";

function App() {
  const [query, setQuery] = useState("");
  const [showFavourites, setShowFavourites] = useState(false);
  const { recipes, loading, error } = useRecipes(query);
  const { favourites, isFavourite, toggleFavourite } = useFavourites();

  const list = showFavourites ? favourites : recipes;
  const noResults =
    !showFavourites && query.trim() && !loading && !error && recipes.length === 0;

  return (
    <main className="min-h-screen bg-orange-50 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-orange-600">Recipe Finder</h1>
        <button
          onClick={() => setShowFavourites((v) => !v)}
          className={`rounded-lg border px-3 py-2 ${
            showFavourites
              ? "border-orange-500 bg-orange-500 text-white"
              : "border-gray-300 bg-white"
          }`}
        >
          ♥ Favourites ({favourites.length})
        </button>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search recipes..."
        className="mt-4 w-full rounded-lg border border-gray-300 bg-white p-3"
      />

      {!showFavourites && loading && (
        <p className="mt-6 text-gray-600">Loading...</p>
      )}
      {!showFavourites && error && <p className="mt-6 text-red-600">{error}</p>}
      {noResults && <p className="mt-6 text-gray-600">No recipes found.</p>}
      {showFavourites && favourites.length === 0 && (
        <p className="mt-6 text-gray-600">
          No favourites yet. Tap the heart on a recipe to save it.
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            isFavourite={isFavourite(recipe.idMeal)}
            onToggle={toggleFavourite}
          />
        ))}
      </div>
    </main>
  );
}

export default App;