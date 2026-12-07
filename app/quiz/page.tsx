import type { Metadata } from "next";
import { QuizRunner } from "@/components/QuizRunner";

export const metadata: Metadata = {
  title: "診断中",
  description: "32の質問に5段階で答えて、あなたの性格タイプを診断します。",
  robots: { index: false },
};

export default function QuizPage() {
  return <QuizRunner />;
}
