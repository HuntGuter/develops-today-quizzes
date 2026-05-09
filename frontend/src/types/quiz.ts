export type QuestionType = "BOOLEAN" | "INPUT" | "CHECKBOX";

export type QuestionOption = {
  id?: number;
  text: string;
  isCorrect: boolean;
  order?: number;
};

export type Question = {
  id?: number;
  text: string;
  type: QuestionType;
  order?: number;
  correctBooleanAnswer?: boolean | null;
  correctTextAnswer?: string | null;
  options?: QuestionOption[];
};

export type Quiz = {
  id: number;
  title: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
};

export type QuizSummary = {
  id: number;
  title: string;
  questionsCount: number;
  createdAt: string;
};

export type CreateQuizPayload = {
  title: string;
  questions: Array<{
    text: string;
    type: QuestionType;
    correctBooleanAnswer?: boolean;
    correctTextAnswer?: string;
    options?: Array<{
      text: string;
      isCorrect: boolean;
    }>;
  }>;
};
