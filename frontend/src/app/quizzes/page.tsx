import Link from "next/link";

import { QuizList } from "@/components/quiz-list";
import { Button } from "@/components/ui/button";

export default function QuizzesPage() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quizzes</h1>
          <p className="text-muted-foreground">
            View all available quizzes and open quiz details.
          </p>
        </div>

        <Button asChild>
          <Link href="/create">Create quiz</Link>
        </Button>
      </div>

      <QuizList />
    </section>
  );
}
