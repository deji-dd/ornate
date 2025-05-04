import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="text-lg mb-8">We are a team of passionate developers...</p>
      <Button
        className="w-fit text-white hover:text-black"
        variant={"white-outline"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to Top
      </Button>
    </div>
  );
}
