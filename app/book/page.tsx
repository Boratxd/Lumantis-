"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    router.push("/book/slots");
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-md border p-2"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-md border p-2"
        />
        <input
          type="tel"
          placeholder="Telefon numarası"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-md border p-2"
        />
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)} //set tag as birth date !!
          className="rounded-md border p-2"
        />
        <button type="submit" className="rounded-lg bg-black py-2 text-white">
          Randevu Ayarla
        </button>
      </form>
    </main>
  );
}
