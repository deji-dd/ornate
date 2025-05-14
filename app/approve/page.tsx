"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Image from "next/image";
import { Loader2 } from "lucide-react";

// 1) Define the shape of your submission object:
interface Submission {
  fullName: string;
  email: string;
  tel: string;
  requestFor: string;
  services: string[];
  additionalDetails?: string;
  status?: string;
}

export default function ApprovalPage() {
  const params = useSearchParams();
  const sid = params.get("sid")!;
  const token = params.get("token")!;
  const router = useRouter();

  // 2) Give useState the correct generic type:
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [action, setAction] = useState("");

  useEffect(() => {
    if (token !== process.env.NEXT_PUBLIC_ADMIN_TOKEN) {
      alert("Unauthorized");
      router.replace("/");
      return;
    }
    // 3) Cast the JSON to your Submission type before calling setSubmission:
    fetch(`/api/submission/${sid}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json() as Promise<Submission>;
      })
      .then((data) => setSubmission(data))
      .catch(() => router.replace("/"));
  }, [sid, token, router]);

  // 4) Annotate your action parameter and return type:
  const handleAction = async (action: "approve" | "reject"): Promise<void> => {
    if (!submission) return;
    setLoading(true);
    setAction(action);
    try {
      const res = await fetch(`/api/submission/${sid}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (!res.ok) throw new Error("Network error");
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      setShowError(true);
    } finally {
      setAction("");
      setLoading(false);
    }
  };

  if (!submission) {
    return <p className="p-8 text-center">Loading…</p>;
  }

  return (
    <Card className="p-8 max-w-lg mx-auto shadow-xl my-8 rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Review Submission</h1>
      <p>
        <strong>Full Name:</strong> {submission.fullName}
      </p>
      <p>
        <strong>Email:</strong> {submission.email}
      </p>
      <p>
        <strong>Phone:</strong> {submission.tel}
      </p>
      <p>
        <strong>Request For:</strong> {submission.requestFor}
      </p>
      <p>
        <strong>Services:</strong> {submission.services.join(", ")}
      </p>
      {submission.additionalDetails && (
        <p>
          <strong>Additional Details:</strong> {submission.additionalDetails}
        </p>
      )}

      <div className="mt-6 flex gap-4">
        <Button
          disabled={loading}
          onClick={() => handleAction("approve")}
          className="px-4 py-2"
        >
          {loading && <Loader2 className="animate-spin h-5 w-5" />}
          Approve
        </Button>
        <Button
          variant={"outline"}
          disabled={loading}
          onClick={() => handleAction("reject")}
          className="px-4 py-2"
        >
          {loading && <Loader2 className="animate-spin h-5 w-5" />}
          Reject
        </Button>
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
          <h1 className="text-2xl font-bold">Request has been {action}ed!</h1>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={showError} onOpenChange={setShowError}>
        <DialogTitle />
        <DialogContent className="items-center flex flex-col">
          <Image src="/error-x.svg" width={60} height={60} alt="Error X" />
          <h1 className="text-2xl font-bold">Something Went Wrong</h1>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
