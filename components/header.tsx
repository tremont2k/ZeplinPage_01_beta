export function Header() {
  return (
    <header className="border-b border-white/80 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <div className="text-xl font-semibold tracking-tight text-slate-950">SignalStack</div>
          <p className="text-sm text-slate-500">Transparent comparison for developing news.</p>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
          Static mocked homepage
        </div>
      </div>
    </header>
  );
}
