"use client";

import Link from "next/link";

import { QuizDeleteButton } from "@/components/quiz-delete-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import { useGetQuizzesQuery } from "@/store/api/quizzes-api";

export function QuizList() {
  const { data: quizzes, isLoading, isError, refetch } = useGetQuizzesQuery();

  if (isLoading) {
    return <p className="text-muted-foreground">Loading quizzes...</p>;
  }

  if (isError) {
    return (
      <div className="space-y-3">
        <p className="text-destructive">Failed to load quizzes.</p>
        <button className="text-sm underline" onClick={() => refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (!quizzes || quizzes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No quizzes yet</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Create your first quiz to see it here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {quizzes.map((quiz) => (
        <Card key={quiz.id}>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div className="space-y-2">
              <CardTitle>
                <Link href={ROUTES.quiz(quiz.id)} className="hover:underline">
                  {quiz.title}
                </Link>
              </CardTitle>

              <Badge variant="secondary">
                {quiz.questionsCount}{" "}
                {quiz.questionsCount === 1 ? "question" : "questions"}
              </Badge>
            </div>

            <QuizDeleteButton quizId={quiz.id} />
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
