import { NextResponse } from "next/server";
import { createAdminClient } from "../../../../lib/supabase/admin";
import { createClient } from "../../../../lib/supabase/server";
import { hasActiveCourseAccess } from "../../../../lib/classroom-access.server";

export const runtime = "nodejs";

const moduleOneLessons = new Set([
  "module-1-teaching-space",
  "module-1-essential-equipment",
  "module-1-internet-and-power",
  "module-1-light-and-sound",
  "module-1-ready-to-teach",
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
    if (!(await hasActiveCourseAccess(user.id))) return NextResponse.json({ error: "Your course checkpoint and enrolment must be complete first." }, { status: 403 });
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
  if (typeof body.lessonKey !== "string" || !moduleOneLessons.has(body.lessonKey)) {
    return NextResponse.json({ error: "That lesson could not be found." }, { status: 400 });
  }

  try {
    if (!(await hasActiveCourseAccess(user.id))) return NextResponse.json({ error: "Your course checkpoint and enrolment must be complete first." }, { status: 403 });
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
