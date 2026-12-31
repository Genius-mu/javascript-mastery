import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";
import { LESSONS, getLesson } from "@/lib/content";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ id: String(lesson.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLesson(Number((await params).id));
  if (!lesson) return {};
  return { title: `Day ${lesson.day}: ${lesson.title}`, description: lesson.description };
}

export default async function LessonPage({ params }: Props) {
  const lesson = getLesson(Number((await params).id));
  if (!lesson) notFound();
  return <LessonPlayer key={lesson.id} lesson={lesson} />;
}
