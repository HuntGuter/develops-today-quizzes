import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Question } from "@/types/quiz";

type QuizQuestionPreviewProps = {
  question: Question;
  index: number;
};

export function QuizQuestionPreview({
  question,
  index,
}: QuizQuestionPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">
            {index + 1}. {question.text}
          </CardTitle>

          <Badge variant="outline">{question.type}</Badge>
        </div>
      </CardHeader>

      <CardContent>
        {question.type === "BOOLEAN" && (
          <p className="text-sm text-muted-foreground">
            Correct answer:{" "}
            <span className="font-medium text-foreground">
              {question.correctBooleanAnswer ? "True" : "False"}
            </span>
          </p>
        )}

        {question.type === "INPUT" && (
          <p className="text-sm text-muted-foreground">
            Expected answer:{" "}
            <span className="font-medium text-foreground">
              {question.correctTextAnswer}
            </span>
          </p>
        )}

        {question.type === "CHECKBOX" && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Options:</p>

            <ul className="space-y-2">
              {question.options?.map((option) => (
                <li
                  key={option.id ?? option.text}
                  className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                >
                  <span>{option.text}</span>

                  {option.isCorrect && (
                    <Badge variant="secondary">Correct</Badge>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
