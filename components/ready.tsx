import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Ready() {
  return (
    <section className="p-16">
      <div
        className="bg-cover bg-center bg-no-repeat w-full h-[926px] gap-5 rounded-xl flex flex-col p-16"
        style={{ backgroundImage: "url('/home-bg-5.png')" }}
      >
        <div className="flex flex-col gap-5 text-center">
          <h1 className="text-5xl font-medium font-sans">
            Ready To Take The First Step Toward Better Care?
          </h1>
          <p className="text-lg text-center font-inter">
            Start by filling out our request form with your name, contact
            details, and the services you’re interested in.
          </p>
        </div>
        <div className="px-24 pt-5">
          <div className="bg-white grid gap-5 mx-auto p-7 rounded-xl">
            <div className="gap-8 grid grid-cols-2">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  type="text"
                  id="fullName"
                  placeholder="Enter your full name..."
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  type="email"
                  id="email"
                  placeholder="Enter your email address..."
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="tel">Phone Number</Label>
                <Input
                  type="tel"
                  id="tel"
                  placeholder="Enter your phone number..."
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="requestFor">Who is this request for?</Label>
                <Input
                  type="text"
                  id="requestFor"
                  placeholder="e.g “my son”, “my client”, “myself"
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="service">Select service interested in</Label>
                <RadioGroup id="service" defaultValue="comfortable">
                  {[
                    "Comprehensive Multidisciplinary Evaluations (CMDE)",
                    "Qualified Service Provider (QSP) Support",
                    "Diagnostic Assessment",
                    "Mental Health Professional Services",
                    "Consulting",
                  ].map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center border border-[#E2E8F0] p-3 space-x-2"
                    >
                      <RadioGroupItem value={service} id={`r${index + 1}`} />
                      <Label
                        className="cursor-pointer w-full"
                        htmlFor={`r${index + 1}`}
                      >
                        {service}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              <div className="flex flex-col w-full max-w-sm items-start gap-1.5">
                <Label htmlFor="additionalDetails">
                  Additional Details (optional)
                </Label>
                <Textarea
                  placeholder="Tell us a little more about what you need or any concerns"
                  id="additionalDetails"
                />
              </div>
            </div>
            <Button className="w-fit self-center mx-auto" variant={"default"}>
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
