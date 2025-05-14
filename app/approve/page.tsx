"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// 1) Define the shape of your submission object:
interface Submission {
  fullName: string;
  email: string;
  services: string[];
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
    try {
      const res = await fetch(`/api/submission/${sid}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (!res.ok) throw new Error("Network error");
      alert(`Submission ${action}ed.`);
      router.replace("/");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!submission) {
    return <p className="p-8 text-center">Loading…</p>;
  }

  return (
    <Suspense>
      <Card className="p-8 max-w-lg mx-auto shadow-xl my-8 rounded-xl">
        <h1 className="text-2xl font-bold mb-4">Review Submission</h1>
        <p>
          <strong>Name:</strong> {submission.fullName}
        </p>
        <p>
          <strong>Email:</strong> {submission.email}
        </p>
        <p>
          <strong>Services:</strong> {submission.services.join(", ")}
        </p>
        <div className="mt-6 flex gap-4">
          <Button
            disabled={loading}
            onClick={() => handleAction("approve")}
            className="px-4 py-2"
          >
            {loading ? "Approving…" : "Approve"}
          </Button>
          <Button
            variant={"outline"}
            disabled={loading}
            onClick={() => handleAction("reject")}
            className="px-4 py-2"
          >
            {loading ? "Rejecting…" : "Reject"}
          </Button>
        </div>
      </Card>
    </Suspense>
  );
}
