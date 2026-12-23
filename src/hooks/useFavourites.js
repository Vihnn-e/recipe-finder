import { useEffect, useState } from "react";

const KEY = "recipe-favourites";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

export function useFavourites() {
  const [favourites, setFavourites] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favourites));
  }, [favourites]);

  const isFavourite = (id) => favourites.some((r) => r.idMeal === id);

  const toggleFavourite = (recipe) => {
    setFavourites((current) =>
      current.some((r) => r.idMeal === recipe.idMeal)
        ? current.filter((r) => r.idMeal !== recipe.idMeal)
        : [...current, recipe]
    );
  };

  return { favourites, isFavourite, toggleFavourite };
}