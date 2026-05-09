"use client";

import Link from "next/link";

import { QuizQuestionPreview } from "@/components/quiz-question-preview";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ROUTES } from "@/constants/routes";
import { useGetQuizQuery } from "@/store/api/quizzes-api";

type QuizDetailProps = {
  quizId: number;
};

export function QuizDetail({ quizId }: QuizDetailProps) {
  const { data: quiz, isLoading, isError, refetch } = useGetQuizQuery(quizId);

  if (isLoading) {
    return <p className="text-muted-foreground">Loading quiz...</p>;
  }

  if (isError || !quiz) {
    return (
      <div className="space-y-4">
        <p className="text-destructive">Failed to load quiz.</p>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>

          <Button asChild>
            <Link href={ROUTES.quizzes}>Back to quizzes</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <Button asChild variant="outline">
          <Link href={ROUTES.quizzes}>Back to quizzes</Link>
        </Button>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">{quiz.title}</h1>
          <p className="text-muted-foreground">
            {quiz.questions.length}{" "}
            {quiz.questions.length === 1 ? "question" : "questions"}
          </p>
        </div>
      </div>

      <Separator />

      <div className="grid gap-4">
        {quiz.questions.map((question, index) => (
          <QuizQuestionPreview
            key={question.id ?? index}
            question={question}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
