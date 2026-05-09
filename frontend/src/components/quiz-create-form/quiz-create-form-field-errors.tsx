import type { AnyFieldApi } from "@tanstack/react-form";

import { getErrorMessages } from "@/lib/quiz-create-form.helpers";

type QuizCreateFormFieldErrorsProps = {
  field: AnyFieldApi;
  forceShow?: boolean;
};

export function QuizCreateFormFieldErrors({
  field,
  forceShow = false,
}: QuizCreateFormFieldErrorsProps) {
  const shouldShow =
    forceShow || field.state.meta.isTouched || field.state.meta.isBlurred;
  const messages = getErrorMessages(field.state.meta.errors);

  if (!shouldShow || messages.length === 0) {
    return null;
  }

  return (
    <div className="space-y-1 text-sm text-destructive">
      {messages.map((message) => (
        <p key={message}>{message}</p>
      ))}
    </div>
  );
}
