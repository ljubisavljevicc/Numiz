import { NextRequest, NextResponse } from "next/server";

const BASE = "https://api.numista.com/api/v3";
const KEY = process.env.NUMISTA_API_KEY!;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const res = await fetch(`${BASE}/types/${id}?lang=en`, {
    headers: { "Numista-API-Key": KEY },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Not found" }, { status: res.status });
  }

  return NextResponse.json(await res.json());
}
