"use client";

import { useState } from "react";

export default function SlotsPage() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const weekSchedule = [
    { day: "Monday", slots: generateSlots() },
    { day: "Tuesday", slots: generateSlots() },
    { day: "Wednesday", slots: generateSlots() },
    { day: "Thursday", slots: generateSlots() },
    { day: "Friday", slots: generateSlots() },
    { day: "Saturday", slots: generateSlots() },
    { day: "Sunday", slots: generateSlots() },
  ];

  return (
    <main className="min-h-screen p-8">
      <h1 className="mb-8 text-center text-3xl font-bold">
        Select Your Time Slot
      </h1>

      <div className="space-y-8">
        {weekSchedule.map((dayData) => (
          <div key={dayData.day}>
            <h2 className="mb-4 text-xl font-semibold">{dayData.day}</h2>

            <div className="grid grid-cols-4 gap-3">
              {dayData.slots.map((slot) => {
                const slotId = `${dayData.day}-${slot.time}`;

                return (
                  <button
                    key={slotId}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slotId)}
                    className={`
                      rounded-lg px-4 py-2 text-sm font-medium transition
                      ${
                        !slot.available
                          ? "bg-red-400 cursor-not-allowed text-white"
                          : selectedSlot === slotId
                            ? "bg-blue-600 text-white"
                            : "bg-green-500 text-white hover:bg-green-600"
                      }
                    `}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

// 🔹 Helper function
function generateSlots() {
  const times = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19.00",
    "20.00",
  ];

  return times.map((time) => ({
    time,
    available: Math.random() > 0.4, // rastgele yeşil/kırmızı
  }));
}
