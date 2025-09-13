"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  const [errorText, setErrorText] = useState("");
  const [framework, setFramework] = useState("General");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  async function handleExplain() {
    setLoading(true);
    setResponse("");
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ errorText, framework }),
      });
      const data = await res.json();
      setResponse(data.explanation);
    } catch {
      setResponse("⚠️ Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col items-center justify-center p-6 max-w-2xl mx-auto space-y-4">
      <h1 className="text-3xl font-bold">🛠 Error Explainer</h1>
      <p className="text-gray-600">Paste any error and get a clear explanation + fix suggestions.</p>

      <Textarea
        placeholder="Paste your error or stack trace here..."
        value={errorText}
        onChange={(e) => setErrorText(e.target.value)}
        className="h-40"
      />

      <Button onClick={handleExplain} disabled={loading || !errorText}>
        {loading ? "Explaining..." : "Explain Error"}
      </Button>

      {response && (
        <Card className="w-full">
          <CardContent className="p-4 whitespace-pre-wrap">
            {response}
          </CardContent>
        </Card>
      )}
    </main>
  );
}
