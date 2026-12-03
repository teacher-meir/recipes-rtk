import { useUpdateRecipeMutation } from "./recipesApi";

export default function RenameRecipe({ recipe }) {
  const [updateRecipe] = useUpdateRecipeMutation();

  function handleClick() {
    const name = prompt("שם חדש", recipe.name);
    if (name) updateRecipe({ id: recipe.id, name });
  }

  return <button onClick={handleClick}>שינוי שם</button>;
}
