import { useOptimistic, useState, useTransition } from "react";
import { saveFavorite } from "./fakeApi";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false); // הערך האמיתי
  const [optimistic, setOptimistic] = useOptimistic(isFavorite);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    const next = !optimistic;
    startTransition(async () => {
      setOptimistic(next); // המסך מתעדכן מיד
      try {
        await saveFavorite(next); // ממתינות לשרת
        startTransition(() => setIsFavorite(next));
      } catch {
        // נכשל: optimistic חוזר לבד לערך האמיתי
      }
    });
  }

  return (
    <div>
      <button onClick={handleClick}>
        {optimistic ? "★ במועדפים" : "☆ הוספה למועדפים"}
      </button>
      {isPending && <small> שומרת...</small>}
    </div>
  );
}
