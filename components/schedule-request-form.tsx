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
import { format, formatInTimeZone, fromZonedTime } from "date-fns-tz";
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

  const [availability, setAvailability] = useState<
    Record<string, { slots: string[]; adminTimezone: string }>
  >({});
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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [scheduledDate, setScheduledDate] = useState<Date | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
          } | null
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
        const availabilityData = data as Record<
          string,
          { slots: string[]; adminTimezone: string }
        >;
        setAvailability(availabilityData);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      setTimeSlots([]);
      setLookup({});
      return;
    }
    const key = format(selectedDate, "yyyy-MM-dd");
    const dateData = availability[key] || { slots: [], adminTimezone: "UTC" };
    const rawSlots = dateData.slots;
    const adminTz = dateData.adminTimezone;

    const displayLookup: Record<string, string> = {};
    const dispSlots = rawSlots.map((slot) => {
      const isoString = `${key}T${slot}:00`;
      // Convert from admin's timezone to selected timezone
      const zonedDate = fromZonedTime(isoString, adminTz);
      const disp = formatInTimeZone(zonedDate, targetZone, "HH:mm");
      displayLookup[disp] = slot;
      return disp;
    });

    setTimeSlots(dispSlots);
    setLookup(displayLookup);
  }, [selectedDate, availability, timezone, targetZone]);

  const handleSubmit = async () => {
    if (!sid || !selectedDate || !selectedTime) return;
    setSubmitting(true);
    const dateKey = format(selectedDate, "yyyy-MM-dd");
    const adminSlot = lookup[selectedTime];
    const adminTz = availability[dateKey]?.adminTimezone || "UTC";

    try {
      const res = await fetch("/api/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sid,
          date: dateKey,
          time: adminSlot,
          adminTimezone: adminTz,
          userTimezone: targetZone,
        }),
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
    <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div
        className="w-full bg-center bg-cover bg-no-repeat rounded-xl flex flex-col gap-6 p-4 sm:p-6 lg:p-8"
        style={{ backgroundImage: "url('/home-bg-5.png')" }}
      >
        <div className="w-full mx-auto bg-white rounded-xl p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Info panel */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <div>
              <p className="text-xs sm:text-sm text-gray-500">
                Ornate Mental Health Services
              </p>
              <h2 className="text-xl sm:text-2xl font-bold">
                Telehealth Session
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
              <Clock size={16} className="min-w-[16px]" />
              <span>60 min</span>
            </div>
            <div className="flex items-start gap-2 text-sm sm:text-base text-gray-600">
              <Video size={16} className="mt-0.5 min-w-[16px]" />
              <span>Web conferencing details provided upon confirmation.</span>
            </div>
            {submission && (
              <div className="flex items-start gap-2 text-sm sm:text-base text-gray-600">
                <User size={16} className="mt-0.5 min-w-[16px]" />
                <span>
                  Scheduling for: <strong>{submission.fullName}</strong>
                </span>
              </div>
            )}
          </div>

          {/* Calendar & submit */}
          <div className="flex flex-col gap-4 sm:gap-6">
            <h1 className="text-xl sm:text-2xl font-bold text-center lg:text-left">
              Select Date & Time
            </h1>

            <Calendar
              mode="single"
              selected={selectedDate ?? undefined}
              onSelect={(day) => setSelectedDate(day || null)}
              fromDate={new Date()}
              disabled={(date) => {
                const key = format(date, "yyyy-MM-dd");
                return !availability[key]?.slots.length;
              }}
              className="rounded-md border p-2"
            />

            <Select value={timezone} onValueChange={setTimezone}>
              <SelectTrigger className="w-full text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <Globe size={16} />
                  <SelectValue placeholder="Select timezone" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local" className="text-sm sm:text-base">
                  Local Time
                </SelectItem>
                <SelectItem value="cet" className="text-sm sm:text-base">
                  CET (GMT+1)
                </SelectItem>
                <SelectItem value="est" className="text-sm sm:text-base">
                  EST (GMT-5)
                </SelectItem>
                <SelectItem value="pst" className="text-sm sm:text-base">
                  PST (GMT-8)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Available Slots */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <h3 className="text-lg sm:text-xl font-medium">Available Slots</h3>
            {selectedDate ? (
              <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "py-2 px-3 border rounded-md text-center text-xs sm:text-sm",
                      selectedTime === time
                        ? "border-pink-500 bg-pink-50 text-pink-600"
                        : "border-gray-200 hover:border-pink-200 hover:bg-pink-50"
                    )}
                  >
                    {timezone === "local"
                      ? time
                      : `${time} ${timezone.toUpperCase()}`}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm sm:text-base text-gray-500">
                Pick a date to see slots
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 items-center mt-6 sm:mt-8">
          <Button
            className="w-full sm:w-fit"
            onClick={handleSubmit}
            disabled={!selectedDate || !selectedTime || submitting}
          >
            {submitting ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              "Schedule Appointment"
            )}
          </Button>

          <p className="text-center text-xs sm:text-sm text-gray-600 px-4">
            Have questions before booking? Reach out to us at
            info@ornatehealthmentalservices.com or call [phone number].
          </p>
        </div>
      </div>

      {/* Responsive Dialogs */}
      <Dialog
        open={showSuccess}
        onOpenChange={(isOpen) => {
          setShowSuccess(isOpen);
          if (!isOpen) router.replace("/");
        }}
      >
        <DialogTitle />
        <DialogContent className="sm:max-w-[425px] max-w-[95vw] rounded-lg">
          <div className="flex flex-col items-center text-center space-y-4">
            <Image src="/check.svg" width={48} height={48} alt="Check" />
            <h2 className="text-xl sm:text-2xl font-bold">Session Scheduled</h2>
            <p className="text-sm sm:text-base text-gray-600">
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
                  {scheduledDate && scheduledAdminSlot
                    ? formatInTimeZone(
                        fromZonedTime(
                          // Create Date object in admin's timezone
                          `${
                            scheduledDate.toISOString().split("T")[0]
                          }T${scheduledAdminSlot}:00`,
                          availability[format(scheduledDate, "yyyy-MM-dd")]
                            ?.adminTimezone || "UTC"
                        ),
                        targetZone,
                        "EEEE, MMMM d 'at' h:mm a (zzz)"
                      )
                    : ""}
                </span>
              </div>

              <div className="flex items-start gap-2 text-muted-foreground">
                <Earth size={18} className="mt-0.5" />
                <span>
                  {availability[format(scheduledDate as Date, "yyyy-MM-dd")]
                    ?.adminTimezone || "UTC"}{" "}
                  → {targetZone}
                </span>
              </div>
              <div className="flex items-start gap-2 text-muted-foreground">
                <Video size={18} className="mt-0.5" />
                <span>Web conferencing details to follow.</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showError} onOpenChange={setShowError}>
        <DialogTitle />
        <DialogContent className="sm:max-w-[425px] max-w-[95vw] rounded-lg">
          <div className="flex flex-col items-center text-center space-y-4">
            <Image src="/error-x.svg" width={48} height={48} alt="Error" />
            <h2 className="text-xl sm:text-2xl font-bold">Booking Error</h2>
            <p className="text-sm sm:text-base text-gray-600">
              We {"couldn't"} complete your booking at this time. Please try
              again or contact us at info@ornatementalhealthservices.com or
              651-3577824 for assistance.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
