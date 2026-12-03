import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const recipesApi = createApi({
  reducerPath: "recipesApi",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Recipe"],
  endpoints: (builder) => ({
    getRecipes: builder.query({
      query: () => "/recipes?limit=12",
      providesTags: ["Recipe"],
    }),
    getRecipeById: builder.query({
      query: (id) => "/recipes/" + id,
    }),
    updateRecipe: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: "/recipes/" + id,
        method: "PUT",
        body: patch,
      }),

      async onQueryStarted(
        { id, ...patch },
        { dispatch, queryFulfilled }
      ) {
        // עדכון מיידי, לפני שהשרת ענה
        const patchResult = dispatch(
          recipesApi.util.updateQueryData(
            "getRecipeById", id, (draft) => {
              Object.assign(draft, patch);
            }
          )
        );
        try {
          await queryFulfilled; // ממתינות לשרת
        } catch {
          patchResult.undo(); // נכשל: חזרה אחורה
        }
      },
    }),
    addRecipe: builder.mutation({
      query: (recipe) => ({
        url: "/recipes/add",
        method: "POST",
        body: recipe,
      }),
      invalidatesTags: ["Recipe"],
    }),
  }),
});

export const {
  useGetRecipesQuery,
  useGetRecipeByIdQuery,
  useAddRecipeMutation,
  useUpdateRecipeMutation,
} = recipesApi;
