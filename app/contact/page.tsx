import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Cta from "@/components/cta";

export default function Contact() {
  return (
    <section className="w-full">
      <div className="flex flex-col gap-4 text-center p-16 pb-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-sans">
          Contact us
        </h1>
        <p className="text-sm sm:text-base lg:text-lg font-inter">
          You can contact us by filling the form provided below, and {"we'll"}{" "}
          respond promptly to assist you
        </p>
      </div>
      <div className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16">
        <div
          className="w-full max-w-5xl mx-auto bg-center bg-cover bg-no-repeat rounded-xl flex flex-col gap-8 p-6 sm:p-10 lg:p-5"
          style={{ backgroundImage: "url('/home-bg-5.png')" }}
        >
          {/* Form container */}
          <div className="w-full flex justify-center">
            <div className="w-full max-w-4xl bg-white rounded-xl p-4 sm:p-6 lg:p-8 grid gap-6">
              {/* Grid of inputs: 1 col mobile, 2 col md+ */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    required
                    type="text"
                    id="fullName"
                    placeholder="Enter your full name..."
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    required
                    type="email"
                    id="email"
                    placeholder="Enter your email address..."
                  />
                </div>

                <div className="flex flex-col gap-1.5 lg:col-span-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    required
                    id="message"
                    placeholder="Tell us a little more about what you need or any concerns"
                    className="min-h-52"
                  />
                </div>
              </div>

              {/* Service selection: full width */}

              {/* Submit */}
              <div className="flex justify-center">
                <Button variant="default" className="w-fit">
                  Submit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Cta />
    </section>
  );
}
