import { QuizCreateForm } from "@/components/quiz-create-form";

export default function CreateQuizPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create quiz</h1>
        <p className="text-muted-foreground">
          Build a quiz with Boolean, Input, and Checkbox questions.
        </p>
      </div>

      <QuizCreateForm />
    </section>
  );
}
