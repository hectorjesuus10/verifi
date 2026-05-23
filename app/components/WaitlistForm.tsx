"use client";
import { useState } from "react";

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

type Status = "idle" | "loading" | "success" | "error";

export function WaitlistForm({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    const endpoint = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT;
    if (!endpoint) {
      setErrorMsg("Waitlist not configured yet — check back soon.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setEmail("");
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p style={{ color: "var(--sage)" }} className="font-semibold text-base">
        ✓ You&apos;re on the list — we&apos;ll reach out when Verifi is ready.
      </p>
    );
  }

  const inputStyle = dark
    ? { border: "1px solid #2D5080", backgroundColor: "#1E3A5F", color: "#fff" }
    : { border: "1px solid #CBD5E1", backgroundColor: "#fff", color: "var(--off-black)" };

  return (
    <div className="flex flex-col gap-2 w-full">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full">
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
          placeholder="your@email.com"
          required
          style={inputStyle}
          className="flex-1 px-4 py-3 rounded-lg text-base placeholder:opacity-50 focus:outline-none focus:ring-2"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          style={{ backgroundColor: "var(--sage)", color: "#fff" }}
          className="px-6 py-3 rounded-lg font-semibold text-base hover:opacity-90 transition-opacity disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "Sending…" : "Get early access"}
        </button>
      </form>
      {status === "error" && (
        <p style={{ color: "#FCA5A5" }} className="text-sm">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
