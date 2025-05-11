import ServiceRequestForm from "@/components/service-request-form";

export default function ServiceRequest() {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 text-center p-16 pb-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-sans">
          Take The First Step Toward Better Care
        </h1>
        <p className="text-sm sm:text-base lg:text-lg font-inter">
          Start by filling out our request form with your name, contact details,
          and the services {"you're"} interested in.
        </p>
      </div>
      <ServiceRequestForm page="service request" />
    </div>
  );
}
