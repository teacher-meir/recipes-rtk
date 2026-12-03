# AI step: reviewing generated code

Example of code an AI tool might return. Do not run it as is: check every line in the official docs.

```js
import { createApi } from "@reduxjs/toolkit";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const recipesApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    getRecipes: builder.query({ query: () => "/recipes" }),
  }),
});

export const { useQuery } = recipesApi;

// store.js
export const store = configureStore({
  reducer: { [recipesApi.reducerPath]: recipesApi.reducer },
  middleware: [recipesApi.middleware],
});
```

## What to check

- createApi מיובא מ-@reduxjs/toolkit: הוא מיובא מ-@reduxjs/toolkit/query/react (או מ-/query בלי הוקים). לבדוק: דף ה-Quick Start בתיעוד.
- useQuery מיוצא מה-api: אין כזה. ההוקים נוצרים לפי שם ה-endpoint: useGetRecipesQuery.
- middleware: [ ... ] כמערך: תחביר ישן. בגרסה 2 של Redux Toolkit כותבים פונקציה: (getDefaultMiddleware) => getDefaultMiddleware().concat(...).
- אין Provider ב-main.jsx: בלי Provider ההוקים לא יעבדו. לבדוק שכל החלקים קיימים.
