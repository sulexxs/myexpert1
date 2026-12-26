import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "../../../lib/supabase/server";

function safeNextPath(value: string | null) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/apply";
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = safeNextPath(request.nextUrl.searchParams.get("next"));
  const destination = new URL(next, request.url);

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const { data: { user } } = await supabase.auth.getUser();
      const fullName = user?.user_metadata?.full_name;
      if (user && typeof fullName === "string" && fullName.trim()) {
        const { error: profileError } = await supabase.from("profiles").upsert({
          id: user.id,
          full_name: fullName.trim().slice(0, 120),
        });
        if (profileError) {
          destination.searchParams.set("accountError", "profile");
          return NextResponse.redirect(destination);
        }
      }
      return NextResponse.redirect(destination);
    }
  }

  return NextResponse.redirect(new URL("/login?error=confirmation", request.url));
}
