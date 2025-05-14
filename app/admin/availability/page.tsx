"use client";

import { useState, useEffect, useMemo } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";

export default function AvailabilityEditor() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [slots, setSlots] = useState<string[]>([]);
  const [newSlot, setNewSlot] = useState("");
  const [saving, setSaving] = useState(false);

  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  // capture admin’s timezone once
  const adminTimezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    [],
  );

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
      body: JSON.stringify({ date: iso, slots, adminTimezone }),
    })
      .then((r) => r.json())
      .then((data: unknown) => {
        const existing = Array.isArray(data) ? (data as string[]) : [];
        setSlots(existing);
      });
  }, [selectedDate, token, router]);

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
        adminTimezone, // include timezone
      }),
    });
    setSaving(false);
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Set Availability</h1>

      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={(day) => day && setSelectedDate(day)}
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
          disabled={saving || slots.length === 0} // disabled if no slots or saving
        >
          {saving ? "Saving…" : "Save Availability"}
        </Button>
      </div>
    </div>
  );
}
