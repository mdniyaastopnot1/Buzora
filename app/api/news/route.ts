import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      articles: [
        {
          title: "Startup funding rebounds as AI ventures lead Q2 activity",
          description: "Global venture capital flows show renewed momentum across early-stage AI and climate tech.",
          url: "https://example.com",
        },
        {
          title: "SMB digitization accelerates across emerging markets",
          description: "Founders are adopting vertical SaaS tools faster than pre-pandemic baselines.",
          url: "https://example.com",
        },
      ],
    });
  }

  try {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=business&country=us&apiKey=${apiKey}`,
      { next: { revalidate: 3600 } },
    );
    const data = (await response.json()) as { articles?: Array<{ title: string; description: string; url: string }> };
    return NextResponse.json({ articles: data.articles ?? [] });
  } catch {
    return NextResponse.json({ articles: [] }, { status: 502 });
  }
}
