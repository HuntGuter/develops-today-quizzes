"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useDeleteQuizMutation } from "@/store/api/quizzes-api";

type QuizDeleteButtonProps = {
  quizId: number;
};

export function QuizDeleteButton({ quizId }: QuizDeleteButtonProps) {
  const [deleteQuiz, { isLoading }] = useDeleteQuizMutation();

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this quiz?",
    );

    if (!confirmed) {
      return;
    }

    await deleteQuiz(quizId).unwrap();
  };

  return (
    <Button
      aria-label="Delete quiz"
      disabled={isLoading}
      size="icon"
      variant="ghost"
      onClick={handleDelete}
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  );
}
