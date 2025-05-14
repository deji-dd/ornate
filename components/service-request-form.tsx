"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "./ui/checkbox";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ServiceRequestForm({ page }: { page?: string }) {
  const router = useRouter();
  // form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [requestFor, setRequestFor] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/service-request-submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          tel,
          requestFor,
          services,
          additionalDetails,
        }),
      });
      if (!res.ok) throw new Error("Network error");
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16">
      <div
        className="w-full bg-center bg-cover bg-no-repeat rounded-xl flex flex-col gap-8 p-6 sm:p-10 lg:p-16"
        style={{ backgroundImage: "url('/home-bg-5.png')" }}
      >
        <form
          onSubmit={handleSubmit}
          className="w-full bg-white rounded-xl p-4 sm:p-6 lg:p-8 grid gap-6 max-w-4xl mx-auto"
        >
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name..."
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="tel">Phone Number</Label>
              <Input
                id="tel"
                type="tel"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                placeholder="Enter your phone number..."
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="requestFor">Who is this request for?</Label>
              <Input
                id="requestFor"
                type="text"
                value={requestFor}
                onChange={(e) => setRequestFor(e.target.value)}
                placeholder='e.g. "my son", "my client", "myself"'
                required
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
                ].map((service, idx) => {
                  const isChecked = services.includes(service);
                  return (
                    <label
                      key={idx}
                      htmlFor={`r${idx}`}
                      className={cn(
                        "flex items-center p-3 rounded-lg cursor-pointer transition-colors",
                        isChecked
                          ? "border-[#E139D6] border bg-[#FCECFC]"
                          : "border border-[#E2E8F0] bg-transparent",
                      )}
                    >
                      <Checkbox
                        id={`r${idx}`}
                        value={service}
                        checked={isChecked}
                        onCheckedChange={() => toggleService(service)}
                      />
                      <span className="ml-2">{service}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="additionalDetails">
                Additional Details (optional)
              </Label>
              <Textarea
                id="additionalDetails"
                value={additionalDetails}
                onChange={(e) => setAdditionalDetails(e.target.value)}
                placeholder="Tell us a little more about what you need or any concerns"
                className="min-h-[200px]"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              type="submit"
              variant="default"
              className="w-fit"
              disabled={loading || services.length === 0}
            >
              {loading && <Loader2 className="animate-spin h-5 w-5" />}
              Get Started
            </Button>
          </div>
        </form>
      </div>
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
          <h1 className="text-2xl font-bold">Thank you!</h1>
          <p className="text-center text-gray-600 text-sm">
            We’ve received your request and will be in touch soon.
          </p>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={showError} onOpenChange={setShowError}>
        <DialogTitle />
        <DialogContent className="items-center flex flex-col">
          <Image src="/error-x.svg" width={60} height={60} alt="Error X" />
          <h1 className="text-2xl font-bold">Something Went Wrong</h1>
          <p className="text-center text-gray-600 text-sm">
            We {"couldn't"} complete your request at this time. Please try again
            or contact us at info@ornatementalhealthservices.com or 651-3577824
            for assistance.
          </p>
        </DialogContent>
      </Dialog>
    </section>
  );
}
