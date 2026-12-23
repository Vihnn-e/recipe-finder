import { useEffect, useState } from "react";
import { searchMeals } from "../api/mealApi";

export function useRecipes(query) {
  const text = query.trim();
  const [result, setResult] = useState({ text: "", recipes: [], error: "" });

  useEffect(() => {
    if (!text) return;

    const controller = new AbortController();

    const timer = setTimeout(() => {
      searchMeals(text, controller.signal)
        .then((recipes) => setResult({ text, recipes, error: "" }))
        .catch((err) => {
          if (err.name !== "AbortError") {
            setResult({ text, recipes: [], error: err.message });
          }
        });
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text]);

  const loading = Boolean(text) && result.text !== text;
  const recipes = text ? result.recipes : [];
  const error = text && result.text === text ? result.error : "";

  return { recipes, loading, error };
}