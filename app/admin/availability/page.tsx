"use client";

import { useState, useEffect, useMemo } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";

export default function AvailabilityEditor() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [fetchedSlots, setFetchedSlots] = useState<string[]>([]);
  const [slots, setSlots] = useState<string[]>([]);
  const [newSlot, setNewSlot] = useState("");
  const [saving, setSaving] = useState(false);

  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const adminTimezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    [],
  );

  // Fetch slots on date change
  useEffect(() => {
    if (token !== process.env.NEXT_PUBLIC_ADMIN_TOKEN) {
      router.replace("/");
      return;
    }

    const iso = selectedDate.toISOString().split("T")[0];

    fetch("/api/availability", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": process.env.NEXT_PUBLIC_ADMIN_TOKEN!,
      },
      body: JSON.stringify({ date: iso, adminTimezone }),
    })
      .then((r) => r.json())
      .then((data: unknown) => {
        const existing = Array.isArray(data) ? (data as string[]) : [];
        setFetchedSlots(existing);
        setSlots(existing); // <-- Reset edited slots to fetched
      });
  }, [selectedDate, token, router, adminTimezone]);

  const addSlot = () => {
    if (newSlot && !slots.includes(newSlot)) {
      setSlots((prev) => [...prev, newSlot]);
      setNewSlot("");
    }
  };

  const save = async () => {
    setSaving(true);
    const iso = selectedDate.toISOString().split("T")[0];

    await fetch("/api/availability", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": process.env.NEXT_PUBLIC_ADMIN_TOKEN!,
      },
      body: JSON.stringify({
        date: iso,
        slots,
        adminTimezone,
      }),
    });

    setFetchedSlots(slots); // Update reference state
    setSlots(slots); // Reset edited state
    setSaving(false);
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Set Availability</h1>

      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={(day) => {
          if (day) setSelectedDate(day); // triggers useEffect which resets slots
        }}
        disabled={(date) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return date < today;
        }}
      />

      <div className="mt-4 flex items-center justify-between">
        <Input
          type="time"
          value={newSlot}
          onChange={(e) => setNewSlot(e.currentTarget.value)}
          className="w-fit"
        />
        <Button onClick={addSlot} disabled={!newSlot}>
          Add
        </Button>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <h2 className="text-lg font-medium mb-2">Existing Slots</h2>
          <div className="flex flex-wrap gap-2">
            {fetchedSlots.map((time) => (
              <button
                key={`fetched-${time}`}
                onClick={() => setSlots((s) => s.filter((x) => x !== time))}
                className="py-1 px-3 border border-gray-300 rounded-md bg-gray-50 text-gray-700 hover:border-red-400 hover:text-red-600"
              >
                {time} <X className="inline h-4 w-4 ml-1" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-medium mb-2">New Slots</h2>
          <div className="flex flex-wrap gap-2">
            {slots
              .filter((time) => !fetchedSlots.includes(time))
              .map((time) => (
                <button
                  key={`new-${time}`}
                  onClick={() => setSlots((s) => s.filter((x) => x !== time))}
                  className="py-1 px-3 border border-pink-500 bg-pink-100 text-pink-700 rounded-md hover:border-red-400 hover:text-red-600"
                >
                  {time} <X className="inline h-4 w-4 ml-1" />
                </button>
              ))}
          </div>
        </div>
      </div>

      <div className="w-full flex">
        <Button
          className="mt-4 self-center mx-auto"
          onClick={save}
          disabled={saving || slots.length === 0}
        >
          {saving ? "Saving…" : "Save Availability"}
        </Button>
      </div>
    </div>
  );
}
