const SHOULD_FAIL = false; // true: מדמה כישלון בשרת

export function saveFavorite(value) {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (SHOULD_FAIL) reject(new Error("fail"));
      else resolve(value);
    }, 1000)
  );
}
