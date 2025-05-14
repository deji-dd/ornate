"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Clock,
  Loader2,
  Video,
  Globe,
  User,
  CalendarCheck2,
  Earth,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, formatInTimeZone } from "date-fns-tz";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Image from "next/image";

export default function ScheduleRequestForm() {
  const router = useRouter();
  const params = useSearchParams();
  const sid = params.get("sid");
  const [submission, setSubmission] = useState<{
    fullName: string;
    email: string;
    tel: string;
    requestFor: string;
    services: string[];
    additionalDetails: string[];
  } | null>(null);

  const [availability, setAvailability] = useState<Record<string, string[]>>(
    {},
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [timezone, setTimezone] = useState<string>("local");

  const userTimeZoneMap: Record<string, string> = {
    local: Intl.DateTimeFormat().resolvedOptions().timeZone,
    est: "America/New_York",
    pst: "America/Los_Angeles",
    cet: "Europe/Paris",
  };
  const targetZone = userTimeZoneMap[timezone];
  const [lookup, setLookup] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<Date | null>(null);
  const [scheduledAdminSlot, setScheduledAdminSlot] = useState<string>("");

  useEffect(() => {
    if (!sid) return;
    fetch(`/api/submission/${sid}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setSubmission(
          data as {
            fullName: string;
            email: string;
            tel: string;
            requestFor: string;
            services: string[];
            additionalDetails: string[];
          } | null,
        );
      })
      .catch(() => {
        router.replace("/");
      });
  }, [sid, router]);

  useEffect(() => {
    fetch("/api/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ days: 14 }),
    })
      .then((res) => res.json())
      .then((data: unknown) => {
        const availabilityData = data as Record<string, { slots: string[] }>;
        const transformed = Object.entries(availabilityData).reduce(
          (acc, [date, { slots }]) => {
            acc[date] = slots;
            return acc;
          },
          {} as Record<string, string[]>,
        );
        setAvailability(transformed);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      setTimeSlots([]);
      setLookup({});
      return;
    }
    const key = format(selectedDate, "yyyy-MM-dd"); // e.g. "2025-05-12"
    const rawSlots = availability[key] || [];

    const displayLookup: Record<string, string> = {};
    const dispSlots = rawSlots.map((slot) => {
      // parse “2025-05-12T14:00:00” in adminZone and format into targetZone
      const isoString = `${key}T${slot}:00`;
      const disp = formatInTimeZone(isoString, targetZone, "HH:mm");
      displayLookup[disp] = slot;
      return disp;
    });

    setTimeSlots(dispSlots);
    setLookup(displayLookup);
  }, [selectedDate, availability, timezone, targetZone]);

  const handleSubmit = async () => {
    if (!sid || !selectedDate || !selectedTime) return;
    setSubmitting(true);
    const date = selectedDate.toISOString().split("T")[0];
    const adminSlot = lookup[selectedTime!];

    try {
      const res = await fetch("/api/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sid, date, time: adminSlot }),
      });
      if (!res.ok) throw new Error("Booking failed");
      // build a user‑friendly confirmation in their TZ

      setScheduledDate(selectedDate);
      setScheduledAdminSlot(adminSlot);
      setShowSuccess(true);
    } catch (e) {
      console.error(e);
      // Show error modal
      setShowError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16">
      <div
        className="w-full bg-center bg-cover bg-no-repeat rounded-xl flex flex-col gap-8 p-6 sm:p-10 lg:p-16"
        style={{ backgroundImage: "url('/home-bg-5.png')" }}
      >
        <div className="w-full mx-auto bg-white rounded-xl p-6 sm:p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info panel */}
          <div className="flex flex-col gap-4 justify-center">
            <div>
              <p className="text-gray-500 text-sm">
                Ornate Mental Health Services
              </p>
              <h2 className="text-2xl font-bold">Telehealth Session</h2>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock size={18} />
              <span>60 min</span>
            </div>
            <div className="flex items-start gap-2 text-gray-600">
              <Video size={18} className="mt-0.5" />
              <span>Web conferencing details provided upon confirmation.</span>
            </div>
            {submission && (
              <div className="flex items-start gap-2 text-gray-600">
                <User size={18} className="mt-0.5" />
                <span>
                  Scheduling for: <strong>{submission.fullName}</strong>
                </span>
              </div>
            )}
          </div>

          {/* Calendar & submit */}
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-bold text-center lg:text-left">
              Select a Date & Time
            </h1>

            <Calendar
              mode="single"
              selected={selectedDate ?? undefined}
              onSelect={(day) => setSelectedDate(day || null)}
              fromDate={new Date()}
              disabled={(date) => {
                const key = format(date, "yyyy-MM-dd");
                return !availability[key]?.length;
              }}
            />

            {/* Time zone selector */}
            <Select
              value={timezone}
              onValueChange={setTimezone}
              // className="mt-2"
            >
              <SelectTrigger className="w-full">
                <div className="flex items-center gap-2">
                  <Globe size={16} />
                  <SelectValue placeholder="Select timezone" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local">Local Time</SelectItem>
                <SelectItem value="cet">CET (GMT+1)</SelectItem>
                <SelectItem value="est">EST (GMT-5)</SelectItem>
                <SelectItem value="pst">PST (GMT-8)</SelectItem>
              </SelectContent>
            </Select>

            {/* Raw listing of available slots */}
            {selectedDate && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "py-2 px-3 border rounded-md text-center text-sm",
                      selectedTime === time
                        ? "border-pink-500 bg-pink-50 text-pink-600"
                        : "border-gray-200 hover:border-pink-200 hover:bg-pink-50",
                    )}
                  >
                    {timezone === "local"
                      ? time
                      : `${time} ${timezone.toUpperCase()}`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overlap: was summary panel */}
          <div className="hidden lg:flex flex-col gap-4">
            <h3 className="text-lg font-medium">Available Slots</h3>
            {/* Mirrored listing for large screens */}
            {selectedDate ? (
              <div className="flex flex-col gap-2">
                {timeSlots.map((time) => (
                  <span
                    key={time}
                    className={cn(
                      "py-1 px-2 rounded text-sm",
                      selectedTime === time
                        ? "bg-pink-100 text-pink-600"
                        : "bg-gray-100 text-gray-700",
                    )}
                  >
                    {timezone === "local"
                      ? time
                      : `${time} ${timezone.toUpperCase()}`}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Pick a date to see slots</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 items-center">
          <Button
            className="w-fit"
            onClick={handleSubmit}
            disabled={!selectedDate || !selectedTime || submitting}
          >
            {submitting ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              "Schedule Appointment"
            )}
          </Button>

          <p className="text-center text-gray-600 text-sm">
            Have questions before booking? Reach out to us at
            info@ornatehealthmentalservices.com or call [phone number].
          </p>
        </div>
      </div>
      {/* Success Dialog */}
      <Dialog
        open={showSuccess}
        onOpenChange={(isOpen) => {
          setShowSuccess(isOpen);
          if (!isOpen) {
            router.replace("/");
          }
        }}
      >
        <DialogTitle />
        <DialogContent className="items-center flex flex-col">
          <Image src="/check.svg" width={60} height={60} alt="Check" />
          <h1 className="text-2xl font-bold">Session Successfully Scheduled</h1>
          <p className="text-center text-gray-600 text-sm">
            Your appointment has been successfully scheduled! A confirmation
            email will be sent to you shortly. We look forward to supporting
            your journey.
          </p>
          <div className="rounded-md max-w-sm w-full border border-solid border-black/10 p-3 flex flex-col gap-3">
            <h1 className="text-xl font-bold">Booking details</h1>
            {submission && (
              <div className="flex items-start gap-2 text-muted-foreground">
                <User size={18} className="mt-0.5" />
                <span>{submission.fullName}</span>
              </div>
            )}
            <div className="flex items-start gap-2 text-muted-foreground">
              <CalendarCheck2 size={18} className="mt-0.5" />
              <span>
                {scheduledDate
                  ? formatInTimeZone(
                      `${scheduledDate.toISOString().split("T")[0]}T${scheduledAdminSlot}:00`,
                      targetZone,
                      "EEEE, MMMM d 'at' HH:mm",
                    )
                  : ""}
              </span>
            </div>
            <div className="flex items-start gap-2 text-muted-foreground">
              <Earth size={18} className="mt-0.5" />
              <span>{targetZone}</span>
            </div>
            <div className="flex items-start gap-2 text-muted-foreground">
              <Video size={18} className="mt-0.5" />
              <span>Web conferencing details to follow.</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={showError} onOpenChange={setShowError}>
        <DialogTitle />
        <DialogContent className="items-center flex flex-col">
          <Image src="/error-x.svg" width={60} height={60} alt="Error X" />
          <h1 className="text-2xl font-bold">Something Went Wrong</h1>
          <p className="text-center text-gray-600 text-sm">
            We {"couldn't"} complete your booking at this time. Please try again
            or contact us at info@ornatementalhealthservices.com or 651-3577824
            for assistance.
          </p>
        </DialogContent>
      </Dialog>
    </section>
  );
}
