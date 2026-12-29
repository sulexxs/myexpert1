import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ signedIn: false, roles: [] }, { status: 401, headers: { "Cache-Control": "no-store" } });

  try {
    const roles = await getStaffRoles(user);
    return NextResponse.json({ signedIn: true, roles }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ signedIn: true, roles: [], error: "Account permissions could not be loaded." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
