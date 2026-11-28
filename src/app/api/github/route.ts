import { NextResponse } from "next/server";
import { getGithubActivity } from "@/lib/github";

// Statically generated and revalidated every 6 hours (matches GITHUB_REVALIDATE_SECONDS).
export const revalidate = 21600;

export async function GET() {
  const data = await getGithubActivity();
  return NextResponse.json(data, {
    headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" },
  });
}
