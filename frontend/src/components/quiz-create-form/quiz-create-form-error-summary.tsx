import { Alert, AlertDescription } from "@/components/ui/alert";

import { getErrorMessages } from "@/lib/quiz-create-form.helpers";

type QuizCreateFormErrorSummaryProps = {
  formErrors: unknown[];
  submissionAttempts: number;
  submitError: string | null;
};

export function QuizCreateFormErrorSummary({
  formErrors,
  submissionAttempts,
  submitError,
}: QuizCreateFormErrorSummaryProps) {
  const validationMessages = getErrorMessages(formErrors);
  const messages = submitError
    ? [
        submitError,
        ...validationMessages.filter((message) => message !== submitError),
      ]
    : validationMessages;

  if (!submitError && submissionAttempts === 0) {
    return null;
  }

  if (messages.length === 0) {
    return null;
  }

  return (
    <Alert variant="destructive">
      <AlertDescription>
        <div className="space-y-1">
          {messages.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>
      </AlertDescription>
    </Alert>
  );
}
