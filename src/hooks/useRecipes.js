import { useEffect, useState } from "react";
import { searchMeals } from "../api/mealApi";

export function useRecipes(query) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const text = query.trim();

    if (!text) {
      setRecipes([]);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError("");

    const timer = setTimeout(() => {
      searchMeals(text, controller.signal)
        .then(setRecipes)
        .catch((err) => {
          if (err.name !== "AbortError") setError(err.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return { recipes, loading, error };
}