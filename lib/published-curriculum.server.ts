import "server-only";
import { createClient } from "./supabase/server";

export type PublishedLesson = { id: string; position: number; title: string; learning_objectives: string[]; notes: string; video_asset_id: string | null };
export type PublishedModule = { id: string; position: number; title: string; summary: string; start_week: number; end_week: number; lessons: PublishedLesson[] };

export async function getPublishedCurriculum() {
  const supabase = await createClient();
  const { data: programme, error: programmeError } = await supabase.from("programmes").select("id, title, description, duration_weeks").eq("slug", "online-esl-teacher-training").maybeSingle();
  if (programmeError || !programme) return { programme: null, modules: [] as PublishedModule[] };
  const { data: modules, error: moduleError } = await supabase.from("modules").select("id, position, title, summary, start_week, end_week").eq("programme_id", programme.id).not("published_at", "is", null).order("position", { ascending: true });
  if (moduleError || !modules?.length) return { programme, modules: [] as PublishedModule[] };
  const { data: lessons, error: lessonError } = await supabase.from("lessons").select("id, module_id, position, title, learning_objectives, notes, video_asset_id").in("module_id", modules.map((module) => module.id)).not("published_at", "is", null).order("position", { ascending: true });
  if (lessonError) return { programme, modules: [] as PublishedModule[] };
  return { programme, modules: modules.map((module) => ({ ...module, lessons: (lessons ?? []).filter((lesson) => lesson.module_id === module.id) })) as PublishedModule[] };
}
