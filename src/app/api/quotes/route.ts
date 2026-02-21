export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const limit = searchParams.get("limit") ?? "10";

  const upstreamUrl = `https://dummyjson.com/quotes?limit=${limit}`;
  const res = await fetch(upstreamUrl, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return Response.json(
      { ok: false, error: "Upstream request failed", status: res.status },
      { status: 502 }
    );
  }

  const data = await res.json();

  return Response.json({
    ok: true,
    total: data.total,
    limit: data.limit,
    quotes: data.quotes,
  });
}