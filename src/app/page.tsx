// app/page.tsx
type Quote = { id: number; quote: string; author: string };
type ApiRes = { quotes: Quote[]; total: number };

export default async function Page() {
  const limit = 10;

  const res = await fetch(`https://dummyjson.com/quotes?limit=${limit}`, {
    cache: "no-store",
  });

  const data = (await res.json()) as ApiRes;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30 backdrop-blur">
          <div>
            <p className="text-sm text-zinc-300">Quote Gallery</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
              คลังคำคม
            </h1>
            <p className="mt-2 text-zinc-300">
              แสดง {data.quotes.length} รายการ (จาก {data.total} รายการทั้งหมด)
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.quotes.map((qItem) => (
            <article
              key={qItem.id}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 backdrop-blur transition hover:border-white/20 hover:bg-white/10"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/5 blur-2xl transition group-hover:bg-white/10" />
              <p className="text-xs text-zinc-400">ID: {qItem.id}</p>

              <div className="mt-3 text-base leading-relaxed text-zinc-100">
                <q className="quotes-none">{qItem.quote}</q>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-sm font-medium text-zinc-200">
                  — {qItem.author}
                </p>
              </div>
            </article>
          ))}
        </div>

        <footer className="mt-10 pb-4 text-center text-xs text-zinc-500">
          Data source: DummyJSON · Rendered with Next.js
        </footer>
      </div>
    </div>
  );
}