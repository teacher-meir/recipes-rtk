import { useFetch } from "../../common/hooks/useFetch";

export default function RecipeDetails({ id, onClose }) {
  const { data, loading, error } = useFetch("https://dummyjson.com/recipes/" + id);

  if (loading) return <p>טוענת מתכון...</p>;
  if (error) return <p>שגיאה: {error}</p>;
  if (!data) return null;

  return (
    <section>
      <h2>{data.name}</h2>
      <p>{data.prepTimeMinutes} דקות הכנה, רמת קושי: {data.difficulty}</p>
      <h3>מצרכים</h3>
      <ul>
        {data.ingredients.map((i, index) => (
          <li key={`${i}-${index}`}>{i}</li>
        ))}
      </ul>
      <button onClick={onClose}>סגירה</button>
    </section>
  );
}
