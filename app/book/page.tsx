"use client";
export default function BookPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Gönderildi");
  };
  return (
    <main className="flex h-screen items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Randevu Seçimi</h1>
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 rounded-xl border p-6 shadow"
      >
        <input
          type="text"
          placeholder="İsim/Soyisim"
          className="rounded-md border p-2"
        />
        <input
          type="email"
          placeholder="Email"
          className="rounded-md border p-2"
        />
        <input type="date" className="rounded-md border p-2" />
        <button type="submit" className="rounded-lg bg-black py-2 text-white">
          Randevu Ayarla
        </button>
      </form>
      <p>Lütfen uygun bir zaman aralığı seçin.</p>
    </main>
  );
}
