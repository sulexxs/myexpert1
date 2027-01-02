import { NextResponse } from "next/server";
import { createAdminClient } from "../../../../lib/supabase/admin";
import { createClient } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

const publishedLessonKeys = new Set([
  "module-1-introduction",
  "module-1-teaching-space",
  "module-1-essential-equipment",
  "module-1-internet-and-power",
  "module-1-light-and-sound",
  "module-1-ready-to-teach",
  "module-1-teacher-vicky",
  "module-1-final-test",
  "module-2-grammar-teaching",
  "module-2-introduction",
  "module-2-pronunciation-phonology",
  "module-2-listening-speaking",
  "module-2-reading-writing",
  "module-2-lesson-planning",
  "module-2-classroom-management",
  "module-2-tefl-certificate",
  "module-2-final-test",
  "module-3-purpose-audience",
  "module-3-introduction",
  "module-3-script-structure",
  "module-3-script-structure-writing",
  "module-3-on-camera-delivery",
  "module-3-recording-quality",
  "module-3-recording-practice",
  "module-3-teacher-vicky",
  "module-3-final-video",
  "module-4-role-evidence",
  "module-4-cv-structure",
  "module-4-tailor-cvs",
  "module-4-proofread-and-review",
  "module-4-final-cvs",
  "module-5-platform-readiness",
  "module-5-classin-practice",
  "module-5-zoom-meet-practice",
  "module-5-interactive-demonstration",
  "module-5-three-demonstrations",
  "module-6-find-suitable-roles",
  "module-6-application-writing",
  "module-6-interview-preparation",
  "module-6-contracts-and-payment",
  "module-6-mock-interview-career-plan",
]);

async function getStudent() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  return user;
}

export async function GET() {
  const user = await getStudent();
  if (!user) return NextResponse.json({ error: "Log in to open your lessons." }, { status: 401 });

  try {
    const admin = createAdminClient();
    const { data, error } = await admin.from("student_lesson_progress").select("lesson_key").eq("student_id", user.id);
    if (error) throw error;
    return NextResponse.json({ completedLessons: data.map((row) => row.lesson_key) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "We could not load your saved lesson progress." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const user = await getStudent();
  if (!user) return NextResponse.json({ error: "Log in to save your lesson progress." }, { status: 401 });

  let body: { lessonKey?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The lesson update was not valid." }, { status: 400 }); }
  if (typeof body.lessonKey !== "string" || !publishedLessonKeys.has(body.lessonKey)) {
    return NextResponse.json({ error: "That lesson could not be found." }, { status: 400 });
  }

  try {
    const admin = createAdminClient();
    const { error } = await admin.from("student_lesson_progress").upsert(
      { student_id: user.id, lesson_key: body.lessonKey },
      { onConflict: "student_id,lesson_key", ignoreDuplicates: true },
    );
    if (error) throw error;
    return NextResponse.json({ saved: true });
  } catch {
    return NextResponse.json({ error: "We could not save this lesson yet. Please try again." }, { status: 503 });
  }
}
