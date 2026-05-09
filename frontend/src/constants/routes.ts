export const ROUTES = {
  home: "/",
  quizzes: "/quizzes",
  create: "/create",

  quiz: (id: number) => `${ROUTES.quizzes}/${id}`,
};
