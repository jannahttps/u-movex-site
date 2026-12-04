import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <p className="mb-4 font-semibold text-blue-300">404 · UMOVEX</p>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="my-5 text-slate-200">Explore our Orlando moving services or return to the homepage.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/#services" className="rounded-xl bg-blue-600 px-5 py-3 font-semibold">Moving services</Link>
        <Link href="/" className="rounded-xl border border-slate-400 px-5 py-3 font-semibold">Home</Link>
      </div>
    </main>
  );
}
