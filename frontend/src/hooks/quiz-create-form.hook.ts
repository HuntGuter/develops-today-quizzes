import { revalidateLogic, useForm } from "@tanstack/react-form";

import type { CreateQuizPayload } from "@/types/quiz";

import { quizCreateFormSchema } from "@/components/quiz-create-form/quiz-create-form.schema";
import {
  buildCreateQuizPayload,
  createDefaultQuizFormValues,
} from "@/lib/quiz-create-form.helpers";

type UseQuizCreateFormParams = {
  createQuiz: (payload: CreateQuizPayload) => Promise<{ id: number }>;
  onSubmitError: (message: string | null) => void;
  onSubmitSuccess: (quizId: number) => void;
};

export function useQuizCreateForm({
  createQuiz,
  onSubmitError,
  onSubmitSuccess,
}: UseQuizCreateFormParams) {
  return useForm({
    defaultValues: createDefaultQuizFormValues(),
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: quizCreateFormSchema,
      onSubmit: quizCreateFormSchema,
    },
    onSubmit: async ({ value }) => {
      onSubmitError(null);

      try {
        const createdQuiz = await createQuiz(buildCreateQuizPayload(value));
        onSubmitSuccess(createdQuiz.id);
      } catch {
        onSubmitError(
          "Failed to create quiz. Please check the form and try again.",
        );
      }
    },
  });
}

export type QuizCreateFormApi = ReturnType<typeof useQuizCreateForm>;
