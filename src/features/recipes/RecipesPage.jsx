import { useState } from "react";
import { useFetch } from "../../common/hooks/useFetch";
import RecipeDetails from "./RecipeDetails";

export default function RecipesPage() {
  const { data, loading, error } = useFetch("https://dummyjson.com/recipes?limit=12");
  const [selectedId, setSelectedId] = useState(null);

  if (loading) return <p>טוענת...</p>;
  if (error) return <p>שגיאה: {error}</p>;
  if (!data) return null;

  return (
    <main>
      <h1>מתכונים</h1>
      <ul>
        {data.recipes.map((r) => (
          <li key={r.id}>
            <button onClick={() => setSelectedId(r.id)}>{r.name}</button>
          </li>
        ))}
      </ul>
      {selectedId && (
        <RecipeDetails id={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </main>
  );
}
