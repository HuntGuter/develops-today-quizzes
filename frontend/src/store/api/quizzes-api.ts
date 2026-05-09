import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { CreateQuizPayload, Quiz, QuizSummary } from "@/types/quiz";

export const quizzesApi = createApi({
  reducerPath: "quizzesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
  }),
  tagTypes: ["Quiz"],
  endpoints: (builder) => ({
    getQuizzes: builder.query<QuizSummary[], void>({
      query: () => "/quizzes",
      providesTags: (result) =>
        result
          ? [
              ...result.map((quiz) => ({
                type: "Quiz" as const,
                id: quiz.id,
              })),
              { type: "Quiz", id: "LIST" },
            ]
          : [{ type: "Quiz", id: "LIST" }],
    }),

    getQuiz: builder.query<Quiz, number>({
      query: (id) => `/quizzes/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Quiz", id }],
    }),

    createQuiz: builder.mutation<Quiz, CreateQuizPayload>({
      query: (body) => ({
        url: "/quizzes",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Quiz", id: "LIST" }],
    }),

    deleteQuiz: builder.mutation<{ success: boolean }, number>({
      query: (id) => ({
        url: `/quizzes/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Quiz", id },
        { type: "Quiz", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetQuizzesQuery,
  useGetQuizQuery,
  useCreateQuizMutation,
  useDeleteQuizMutation,
} = quizzesApi;
