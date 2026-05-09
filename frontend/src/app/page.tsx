import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight">Quiz Builder</h1>
        <p className="max-w-2xl text-muted-foreground">
          Create custom quizzes with Boolean, Input, and Checkbox questions.
          View all quizzes and inspect every quiz structure in detail.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href={ROUTES.create}>Create quiz</Link>
        </Button>

        <Button asChild variant="outline">
          <Link href={ROUTES.quizzes}>View quizzes</Link>
        </Button>
      </div>
    </section>
  );
}
