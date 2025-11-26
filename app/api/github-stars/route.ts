import { NextResponse } from "next/server";

export async function GET() {
  const repo = process.env.GITHUB_REPO || "vercel/next.js";
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    return NextResponse.json({ stars: data.stargazers_count, repo });
  } catch (e) {
    return NextResponse.json({ stars: null, repo, error: String(e) }, { status: 200 });
  }
}

