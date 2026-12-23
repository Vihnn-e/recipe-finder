const BASE = "https://www.themealdb.com/api/json/v1/1";

export async function searchMeals(query, signal) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(query)}`, {
    signal,
  });
  if (!res.ok) throw new Error("Could not load recipes");
  const data = await res.json();
  return data.meals ?? [];
}