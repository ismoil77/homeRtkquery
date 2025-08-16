import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://37.27.29.18:8001",
  }),
  tagTypes: ["Todos"],
  endpoints: (builder) => ({
    getTodos: builder.query({
      query: () => "/api/to-dos",
      providesTags: ["Todos"],
    }),

    addTodo: builder.mutation({
      query: (newTodo) => {
        const formData = new FormData();
        formData.append("Name", newTodo.Name);
        formData.append("Description", newTodo.Description);
        if (newTodo.Images) {
          formData.append("Images", newTodo.Images);
        }
        return {
          url: "/api/to-dos",
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: ["Todos"],
    }),

    editTodo: builder.mutation({
      query: (todo) => ({
        url: "/api/to-dos",
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: {
          id: todo.id,
          name: todo.name,
          description: todo.description,
        },
      }),
      invalidatesTags: ["Todos"],
    }),

    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/api/to-dos?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),
    addImage: builder.mutation({
  query: (formData) => ({
    url: `/todos/${formData.todoId}/images`,
    method: "POST",
    body: formData,
  }),
}),
deleteImage: builder.mutation({
  query: ({ todoId, imageId }) => ({
    url: `/todos/${todoId}/images/${imageId}`,
    method: "DELETE",
  }),
}),
    isCompletedUser: builder.mutation({
      query: (id) => ({
        url: `/completed?id=${id}`,
        method: "PUT",
      }),
      invalidatesTags: ["Todos"],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useIsCompletedUserMutation,
  useAddImageMutation,
  useDeleteImageMutation
} = todoApi;
