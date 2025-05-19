"use client";

import { useState, useEffect, useMemo } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";

function toLocalISOString(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = formatter.formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

export default function AvailabilityEditor() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [fetchedSlots, setFetchedSlots] = useState<string[]>([]);
  const [slots, setSlots] = useState<string[]>([]);
  const [newSlot, setNewSlot] = useState("");
  const [saving, setSaving] = useState(false);

  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const adminTimezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    []
  );

  // Fetch slots on date change
  useEffect(() => {
    if (token !== process.env.NEXT_PUBLIC_ADMIN_TOKEN) {
      router.replace("/");
      return;
    }

    const iso = toLocalISOString(selectedDate, adminTimezone);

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
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const isValidResponse = (obj: any): obj is { slots: string[] } => {
          return (
            obj &&
            Array.isArray(obj.slots) &&
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            obj.slots.every((item: any) => typeof item === "string")
          );
        };

        if (isValidResponse(data)) {
          setFetchedSlots(data.slots);
          setSlots(data.slots);
        } else {
          console.error("Invalid API response format");
          setFetchedSlots([]);
          setSlots([]);
        }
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
    const iso = toLocalISOString(selectedDate, adminTimezone);

    try {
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

      // Refresh data after save
      const res = await fetch("/api/availability", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": process.env.NEXT_PUBLIC_ADMIN_TOKEN!,
        },
        body: JSON.stringify({ date: iso, adminTimezone }),
      });

      const newData = (await res.json()) as { slots: string[] };
      setFetchedSlots(newData.slots);
      setSlots(newData.slots);
    } finally {
      setSaving(false);
    }
  };

  const existingSlots = slots.filter((time) => fetchedSlots.includes(time));
  const newSlots = slots.filter((time) => !fetchedSlots.includes(time));

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <h1 className="text-xl sm:text-2xl mb-6 sm:mb-8">Set Availability</h1>

      <div className="flex flex-col md:flex-row gap-4 md:gap-8">
        {/* Calendar Section */}
        <div className="flex flex-col gap-4 w-full md:max-w-[350px]">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(day) => day && setSelectedDate(day)}
            disabled={(date) => {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              return date < today;
            }}
            className="rounded-md border"
          />

          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              type="time"
              value={newSlot}
              onChange={(e) => setNewSlot(e.target.value)}
              className="w-full sm:flex-1"
            />
            <Button
              onClick={addSlot}
              disabled={!newSlot}
              className="w-full sm:w-auto"
            >
              Add
            </Button>
          </div>
        </div>

        {/* Slots Section */}
        <div className="flex-1 space-y-4 sm:space-y-6">
          <div>
            <h2 className="text-base sm:text-lg font-medium mb-2 sm:mb-3">
              Existing Slots
            </h2>
            <div className="flex flex-wrap gap-2">
              {existingSlots.map((time) => (
                <button
                  key={`existing-${time}`}
                  onClick={() => setSlots((s) => s.filter((t) => t !== time))}
                  className="py-2 px-3 sm:py-1.5 sm:px-3 border border-gray-300 rounded-md bg-gray-50 text-gray-700 hover:border-red-400 hover:text-red-600 transition-colors text-sm sm:text-base w-full sm:w-auto flex items-center justify-between sm:justify-normal"
                >
                  {time}
                  <X className="inline h-4 w-4 ml-1" />
                </button>
              ))}
              {existingSlots.length === 0 && (
                <p className="text-gray-500 text-sm">No existing slots</p>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-medium mb-2 sm:mb-3">
              New Slots
            </h2>
            <div className="flex flex-wrap gap-2">
              {newSlots.map((time) => (
                <button
                  key={`new-${time}`}
                  onClick={() => setSlots((s) => s.filter((t) => t !== time))}
                  className="py-2 px-3 sm:py-1.5 sm:px-3 border border-blue-500 bg-blue-50 text-blue-700 rounded-md hover:border-red-400 hover:text-red-600 transition-colors text-sm sm:text-base w-full sm:w-auto flex items-center justify-between sm:justify-normal"
                >
                  {time}
                  <X className="inline h-4 w-4 ml-1" />
                </button>
              ))}
              {newSlots.length === 0 && (
                <p className="text-gray-500 text-sm">No new slots added</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 flex justify-center">
        <Button
          onClick={save}
          disabled={saving || slots.length === 0}
          className="px-4 py-2 sm:px-8 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
        >
          {saving ? "Saving..." : "Save Availability"}
        </Button>
      </div>
    </div>
  );
}
