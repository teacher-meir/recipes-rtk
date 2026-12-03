import { useState } from "react";
import { useGetRecipesQuery } from "./recipesApi";
import RecipeDetails from "./RecipeDetails";
import AddRecipeForm from "./AddRecipeForm";

export default function RecipesPage() {
  const { data, isLoading, isError } = useGetRecipesQuery();
  const [selectedId, setSelectedId] = useState(null);

  if (isLoading) return <p>טוענת...</p>;
  if (isError) return <p>שגיאה בטעינת המתכונים</p>;

  return (
    <main>
      <h1>מתכונים</h1>
      <AddRecipeForm />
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
