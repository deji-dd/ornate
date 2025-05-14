"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Cta from "@/components/cta";
import { Loader2, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, message }),
      });
      if (!res.ok) throw new Error("Network error");
      setShowSuccess(true);
    } catch (err: any) {
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="w-full">
        <div className="flex flex-col gap-4 text-center p-16 pb-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-sans">
            Contact us
          </h1>
          <p className="text-sm sm:text-base lg:text-lg font-inter">
            You can contact us by filling the form below, and we'll respond
            promptly.
          </p>
        </div>

        <div className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16">
          <div
            className="w-full max-w-5xl mx-auto bg-center bg-cover bg-no-repeat rounded-xl flex flex-col gap-8 p-6 sm:p-10 lg:p-5"
            style={{ backgroundImage: "url('/home-bg-5.png')" }}
          >
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-4xl mx-auto bg-white rounded-xl p-4 sm:p-6 lg:p-8 grid gap-6"
            >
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
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need or any concerns"
                    className="min-h-52"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  variant="default"
                  className="w-fit flex items-center gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Mail className="h-5 w-5" />
                  )}
                  <span>Submit</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
        <Cta />
      </section>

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
    </>
  );
}
