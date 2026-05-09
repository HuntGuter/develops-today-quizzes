import { z } from "zod";

import { MIN_OPTIONS_COUNT } from "@/lib/quiz-create-form.helpers";

const optionSchema = z.object({
  clientId: z.string(),
  text: z.string(),
  isCorrect: z.boolean(),
});

const questionSchema = z
  .object({
    clientId: z.string(),
    text: z.string().trim().min(1, "Question text is required."),
    type: z.enum(["BOOLEAN", "INPUT", "CHECKBOX"]),
    correctBooleanAnswer: z.boolean(),
    correctTextAnswer: z.string(),
    options: z.array(optionSchema),
  })
  .superRefine((question, ctx) => {
    if (
      question.type === "INPUT" &&
      question.correctTextAnswer.trim().length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Correct text answer is required.",
        path: ["correctTextAnswer"],
      });
    }

    if (question.type !== "CHECKBOX") {
      return;
    }

    if (question.options.length < MIN_OPTIONS_COUNT) {
      ctx.addIssue({
        code: "custom",
        message: "Checkbox questions must have at least two options.",
        path: ["options"],
      });
    }

    question.options.forEach((option, optionIndex) => {
      if (!option.text.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "Option text is required.",
          path: ["options", optionIndex, "text"],
        });
      }
    });

    if (!question.options.some((option) => option.isCorrect)) {
      ctx.addIssue({
        code: "custom",
        message: "At least one option must be marked as correct.",
        path: ["options"],
      });
    }
  });

export const quizCreateFormSchema = z.object({
  title: z.string().trim().min(1, "Quiz title is required."),
  questions: z
    .array(questionSchema)
    .min(1, "At least one question is required."),
});
