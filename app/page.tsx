import Link from "next/link";
export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Lumantis</h1>
      <Link href="/book">
        <button className="rounded-lg bg-black px-6 py-3 text-white">
          Randevu Oluştur
        </button>
      </Link>
    </main>
  );
}
