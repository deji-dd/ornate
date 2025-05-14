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

      <ul className="mt-2 space-y-1">
        {slots.map((t) => (
          <li key={t} className="flex justify-between items-center">
            <span>{t}</span>
            <Button
              size="icon"
              onClick={() => setSlots((s) => s.filter((x) => x !== t))}
            >
              <X />
            </Button>
          </li>
        ))}
      </ul>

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
