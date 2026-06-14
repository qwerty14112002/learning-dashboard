export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* sidebar ghost */}
      <aside className="hidden lg:flex w-[216px] shrink-0 flex-col gap-2 p-4 border-r border-[rgba(255,255,255,0.05)] bg-[#0f0f17]">
        <div className="h-7 w-24 rounded-lg bg-[#1a1a26] animate-pulse mb-5" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-9 rounded-xl bg-[#1a1a26] animate-pulse" style={{ animationDelay: `${i * 80}ms` }} />
        ))}
      </aside>

      {/* grid ghost */}
      <main className="flex-1 p-5 grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 auto-rows-[minmax(130px,auto)] content-start overflow-y-auto">
        {/* hero */}
        <div className="col-span-1 md:col-span-2 rounded-2xl bg-[#0f0f17] border border-[rgba(255,255,255,0.05)] min-h-[190px] animate-pulse" />
        {/* course tiles */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-2xl bg-[#0f0f17] border border-[rgba(255,255,255,0.05)] min-h-[150px] animate-pulse" style={{ animationDelay: `${i * 60}ms` }} />
        ))}
        {/* activity */}
        <div className="col-span-1 md:col-span-2 rounded-2xl bg-[#0f0f17] border border-[rgba(255,255,255,0.05)] min-h-[160px] animate-pulse" />
      </main>
    </div>
  );
}
