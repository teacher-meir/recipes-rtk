import { useState } from "react";
import { useAddRecipeMutation } from "./recipesApi";

export default function AddRecipeForm() {
  const [name, setName] = useState("");
  const [addRecipe, { isLoading }] = useAddRecipeMutation();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await addRecipe({ name, difficulty: "Easy" }).unwrap();
      setName("");
    } catch (err) {
      console.error("ההוספה נכשלה", err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button disabled={isLoading || !name.trim()}>
        {isLoading ? "שומרת..." : "הוספה"}
      </button>
    </form>
  );
}
