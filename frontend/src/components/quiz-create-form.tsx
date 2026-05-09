"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateQuizMutation } from "@/store/api/quizzes-api";

import { useQuizCreateForm } from "@/hooks/quiz-create-form.hook";
import { createEmptyQuestion } from "@/lib/quiz-create-form.helpers";
import { QuizCreateFormErrorSummary } from "./quiz-create-form/quiz-create-form-error-summary";
import { QuizCreateFormFieldErrors } from "./quiz-create-form/quiz-create-form-field-errors";
import { QuizCreateQuestionCard } from "./quiz-create-form/quiz-create-question-card";

export function QuizCreateForm() {
  const router = useRouter();
  const [createQuiz] = useCreateQuizMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useQuizCreateForm({
    createQuiz: (payload) => createQuiz(payload).unwrap(),
    onSubmitError: setSubmitError,
    onSubmitSuccess: (quizId) => {
      router.push(`/quizzes/${quizId}`);
    },
  });

  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <form.Subscribe
        selector={(state) => ({
          formErrors: state.errors,
          submissionAttempts: state.submissionAttempts,
        })}
      >
        {({ formErrors, submissionAttempts }) => (
          <QuizCreateFormErrorSummary
            formErrors={formErrors}
            submissionAttempts={submissionAttempts}
            submitError={submitError}
          />
        )}
      </form.Subscribe>

      <Card>
        <CardHeader>
          <CardTitle>Quiz information</CardTitle>
        </CardHeader>

        <CardContent className="space-y-2">
          <Label htmlFor="title">Quiz title</Label>

          <form.Field name="title">
            {(field) => (
              <>
                <Input
                  id="title"
                  placeholder="Enter quiz title"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                />

                <QuizCreateFormFieldErrors field={field} />
              </>
            )}
          </form.Field>
        </CardContent>
      </Card>

      <form.Field mode="array" name="questions">
        {(questionsField) => (
          <>
            <QuizCreateFormFieldErrors field={questionsField} />

            <div className="space-y-4">
              {questionsField.state.value.map((question, questionIndex) => (
                <QuizCreateQuestionCard
                  key={question.clientId}
                  canRemove={questionsField.state.value.length > 1}
                  form={form}
                  questionIndex={questionIndex}
                  onRemoveQuestion={() => questionsField.removeValue(questionIndex)}
                />
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => questionsField.pushValue(createEmptyQuestion())}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add question
              </Button>

              <form.Subscribe
                selector={(state) => [state.canSubmit, state.isSubmitting]}
              >
                {([canSubmit, isSubmitting]) => (
                  <Button disabled={!canSubmit || isSubmitting} type="submit">
                    {isSubmitting ? "Creating..." : "Create quiz"}
                  </Button>
                )}
              </form.Subscribe>
            </div>
          </>
        )}
      </form.Field>
    </form>
  );
}
