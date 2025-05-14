import ScheduleRequestForm from "@/components/schedule-request-form";

export default function AppointmentScheduler({
  searchParams,
}: {
  searchParams: { sid?: string };
}) {
  const sid = searchParams.sid;
  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 text-center p-16 pb-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-sans">
          Book Your Session
        </h1>
        <p className="text-sm sm:text-base lg:text-lg font-inter">
          Thank you for completing the intake form! Please select a date and
          time below to schedule your session with one of our professionals. A
          secure Zoom link will be sent to your email after confirmation.
        </p>
      </div>
      <ScheduleRequestForm sid={sid} />
    </div>
  );
}
