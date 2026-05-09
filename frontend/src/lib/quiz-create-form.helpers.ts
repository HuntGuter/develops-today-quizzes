import type { CreateQuizPayload, QuestionType } from "@/types/quiz";

export const MIN_OPTIONS_COUNT = 2;

export const QUESTION_TYPE_OPTIONS: Array<{
  label: string;
  value: QuestionType;
}> = [
  { label: "Boolean", value: "BOOLEAN" },
  { label: "Input", value: "INPUT" },
  { label: "Checkbox", value: "CHECKBOX" },
];

export type QuizCreateFormOptionValue = {
  clientId: string;
  text: string;
  isCorrect: boolean;
};

export type QuizCreateFormQuestionValue = {
  clientId: string;
  text: string;
  type: QuestionType;
  correctBooleanAnswer: boolean;
  correctTextAnswer: string;
  options: QuizCreateFormOptionValue[];
};

export type QuizCreateFormValues = {
  title: string;
  questions: QuizCreateFormQuestionValue[];
};

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return Math.random().toString(36).slice(2);
};

export const createEmptyOption = (
  clientId = createId(),
): QuizCreateFormOptionValue => ({
  clientId,
  text: "",
  isCorrect: false,
});

export const createEmptyQuestion = (
  clientId = createId(),
): QuizCreateFormQuestionValue => ({
  clientId,
  text: "",
  type: "BOOLEAN",
  correctBooleanAnswer: true,
  correctTextAnswer: "",
  options: [createEmptyOption(), createEmptyOption()],
});

export const createDefaultQuizFormValues = (): QuizCreateFormValues => ({
  title: "",
  questions: [
    {
      clientId: "question-initial-1",
      text: "",
      type: "BOOLEAN",
      correctBooleanAnswer: true,
      correctTextAnswer: "",
      options: [
        createEmptyOption("question-initial-1-option-1"),
        createEmptyOption("question-initial-1-option-2"),
      ],
    },
  ],
});

export const ensureQuestionHasMinimumOptions = (
  question: QuizCreateFormQuestionValue,
): QuizCreateFormQuestionValue => {
  if (question.options.length >= MIN_OPTIONS_COUNT) {
    return question;
  }

  return {
    ...question,
    options: [
      ...question.options,
      ...Array.from({ length: MIN_OPTIONS_COUNT - question.options.length }, () =>
        createEmptyOption(),
      ),
    ],
  };
};

export const normalizeQuestionForType = (
  question: QuizCreateFormQuestionValue,
  type: QuestionType,
): QuizCreateFormQuestionValue => {
  if (question.type === type) {
    return question;
  }

  return {
    ...question,
    type,
    correctBooleanAnswer: question.correctBooleanAnswer,
    correctTextAnswer: question.correctTextAnswer,
    options:
      type === "CHECKBOX"
        ? ensureQuestionHasMinimumOptions(question).options
        : question.options,
  };
};

export const buildCreateQuizPayload = (
  values: QuizCreateFormValues,
): CreateQuizPayload => ({
  title: values.title.trim(),
  questions: values.questions.map((question) => {
    if (question.type === "BOOLEAN") {
      return {
        text: question.text.trim(),
        type: question.type,
        correctBooleanAnswer: question.correctBooleanAnswer,
      };
    }

    if (question.type === "INPUT") {
      return {
        text: question.text.trim(),
        type: question.type,
        correctTextAnswer: question.correctTextAnswer.trim(),
      };
    }

    return {
      text: question.text.trim(),
      type: question.type,
      options: question.options.map((option) => ({
        text: option.text.trim(),
        isCorrect: option.isCorrect,
      })),
    };
  }),
});

export const getErrorMessages = (errors: unknown[]): string[] => {
  const messages = errors.flatMap((error) => {
    if (typeof error === "string") {
      return [error];
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      typeof error.message === "string"
    ) {
      return [error.message];
    }

    return [];
  });

  return Array.from(new Set(messages));
};
