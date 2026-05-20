import { NextRequest, NextResponse } from "next/server";

const BASE = "https://api.numista.com/api/v3";
const KEY = process.env.NUMISTA_API_KEY!;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const page = searchParams.get("page") ?? "1";
  const count = searchParams.get("count") ?? "20";
  const category = searchParams.get("category") ?? "";

  const params = new URLSearchParams({ q, lang: "en", page, count });
  if (category) params.set("category", category);

  const res = await fetch(`${BASE}/types?${params}`, {
    headers: { "Numista-API-Key": KEY },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Numista API error" }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
