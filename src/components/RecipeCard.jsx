function RecipeCard({ recipe, isFavourite, onToggle }) {
  return (
    <article className="relative overflow-hidden rounded-xl bg-white shadow-md">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <button
        onClick={() => onToggle(recipe)}
        aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        aria-pressed={isFavourite}
        className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-xl shadow"
      >
        {isFavourite ? "♥" : "♡"}
      </button>
      <div className="p-3">
        <h2 className="font-semibold">{recipe.strMeal}</h2>
        <p className="text-sm text-gray-600">
          {recipe.strCategory} · {recipe.strArea}
        </p>
      </div>
    </article>
  );
}

export default RecipeCard;