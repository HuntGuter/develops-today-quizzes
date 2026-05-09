import { configureStore } from "@reduxjs/toolkit";

import { quizzesApi } from "./api/quizzes-api";

export const makeStore = () => {
  return configureStore({
    reducer: {
      [quizzesApi.reducerPath]: quizzesApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(quizzesApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
