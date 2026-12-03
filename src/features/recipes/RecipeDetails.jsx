import { useGetRecipeByIdQuery } from "./recipesApi";
import RenameRecipe from "./RenameRecipe";
import FavoriteButton from "./FavoriteButton";

export default function RecipeDetails({ id, onClose }) {
  const { data, isLoading, isFetching, isError } =
    useGetRecipeByIdQuery(id);

  if (isLoading) return <p>טוענת מתכון...</p>;
  if (isError) return <p>שגיאה בטעינת המתכון</p>;

  return (
    <section>
      <h2>{data.name}</h2>
      <FavoriteButton />
      <RenameRecipe recipe={data} />
      {isFetching && <small>מרעננת...</small>}
      <p>{data.prepTimeMinutes} דקות, קושי: {data.difficulty}</p>
      <ul>
        {data.ingredients.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <button onClick={onClose}>סגירה</button>
    </section>
  );
}
