import { QuizDetail } from "@/components/quiz-detail";

type QuizDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function QuizDetailPage({ params }: QuizDetailPageProps) {
  const { id } = await params;

  return <QuizDetail quizId={Number(id)} />;
}
