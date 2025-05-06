import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "./ui/checkbox";

export default function ServiceRequestForm({ page }: { page?: string }) {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16">
      <div
        className="w-full bg-center bg-cover bg-no-repeat rounded-xl flex flex-col gap-8 p-6 sm:p-10 lg:p-16"
        style={{ backgroundImage: "url('/home-bg-5.png')" }}
      >
        {/* Heading */}
        {!page && (
          <div className="flex flex-col gap-4 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-sans">
              Ready To Take The First Step Toward Better Care?
            </h1>
            <p className="text-sm sm:text-base lg:text-lg font-inter">
              Start by filling out our request form with your name, contact
              details, and the services you’re interested in.
            </p>
          </div>
        )}

        {/* Form container */}
        <div className="w-full flex justify-center">
          <div className="w-full max-w-4xl bg-white rounded-xl p-4 sm:p-6 lg:p-8 grid gap-6">
            {/* Grid of inputs: 1 col mobile, 2 col md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  type="text"
                  id="fullName"
                  placeholder="Enter your full name..."
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  type="email"
                  id="email"
                  placeholder="Enter your email address..."
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="tel">Phone Number</Label>
                <Input
                  type="tel"
                  id="tel"
                  placeholder="Enter your phone number..."
                />
              </div>

              {/* Request for */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="requestFor">Who is this request for?</Label>
                <Input
                  type="text"
                  id="requestFor"
                  placeholder='e.g. "my son", "my client", "myself"'
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="service">Select service(s) interested in</Label>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    "Comprehensive Multidisciplinary Evaluations (CMDE)",
                    "Qualified Service Provider (QSP) Support",
                    "Diagnostic Assessment",
                    "Mental Health Professional Services",
                    "Consulting",
                  ].map((service, idx) => (
                    <label
                      key={idx}
                      htmlFor={`r${idx}`}
                      className="flex items-center border border-[#E2E8F0] p-3 rounded-lg cursor-pointer"
                    >
                      <Checkbox value={service} id={`r${idx}`} />
                      <span className="ml-2">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Additional details */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="additionalDetails">
                  Additional Details (optional)
                </Label>
                <Textarea
                  id="additionalDetails"
                  placeholder="Tell us a little more about what you need or any concerns"
                  className="min-h-1/2"
                />
              </div>
            </div>

            {/* Service selection: full width */}

            {/* Submit */}
            <div className="flex justify-center">
              <Button variant="default" className="w-fit">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
