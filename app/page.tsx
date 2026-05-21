export default function Home() {
  return (
    <main className="flex flex-col">
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Proof />
      <Pricing />
      <FAQ />
      <CTAFinal />
    </main>
  );
}

function Nav() {
  return (
    <header style={{ backgroundColor: "var(--navy)" }} className="px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <span
          style={{ color: "#fff", fontFamily: "var(--font-heading)" }}
          className="text-xl font-bold tracking-tight"
        >
          Verifi
        </span>
        <a
          href="#pricing"
          style={{ backgroundColor: "var(--sage)", color: "#fff" }}
          className="px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Try free
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={{ backgroundColor: "var(--navy)" }} className="px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col gap-6">
          <h1
            style={{ color: "#fff", fontFamily: "var(--font-heading)" }}
            className="text-4xl md:text-5xl font-bold leading-tight"
          >
            See every AI change before it hits your spreadsheet.
          </h1>
          <p style={{ color: "#CBD5E1" }} className="text-lg leading-relaxed">
            Verifi shows you a clear diff of what AI will add or modify — with a
            plain-language explanation — before you confirm anything. Built for
            consultants and founders who can&apos;t afford surprises in client
            deliverables.
          </p>
          <a
            href="#pricing"
            style={{ backgroundColor: "var(--sage)", color: "#fff" }}
            className="self-start px-6 py-3 rounded-lg font-semibold text-base hover:opacity-90 transition-opacity"
          >
            Try free — no signup needed
          </a>
          <p style={{ color: "var(--slate)" }} className="text-sm">
            Used by 200+ consultants and SME operators in Japan
          </p>
        </div>
        <div className="flex-1 w-full">
          <div
            style={{ backgroundColor: "#1E3A5F", border: "1px solid #2D5080" }}
            className="rounded-xl p-4 shadow-2xl"
          >
            <DiffPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

function DiffPreview() {
  const rows = [
    { id: "001", desc: "Revenue Q1", value: "$42,000", type: "unchanged" },
    { id: "002", desc: "Operating costs", value: "$18,500", type: "unchanged" },
    { id: "003", desc: "Q3 projected revenue", value: "$51,000", type: "added" },
    { id: "004", desc: "Gross margin", value: "38%", type: "modified" },
    { id: "005", desc: "6-month runway", value: "8.2 months", type: "added" },
  ];

  return (
    <div className="text-xs font-mono">
      <div
        style={{ backgroundColor: "#0F2444", color: "#94A3B8" }}
        className="rounded-t-lg px-3 py-2 flex gap-4 font-semibold text-xs"
      >
        <span className="w-8">ID</span>
        <span className="flex-1">Description</span>
        <span className="w-24 text-right">Value</span>
        <span className="w-6 text-center">±</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.id}
          style={{
            backgroundColor:
              r.type === "added" ? "#1A3D2B" : r.type === "modified" ? "#3D2E0A" : "transparent",
            borderLeft:
              r.type === "added"
                ? "3px solid #5F8A6B"
                : r.type === "modified"
                ? "3px solid #D4860A"
                : "3px solid transparent",
            color:
              r.type === "added" ? "#86EFAC" : r.type === "modified" ? "#FCD34D" : "#CBD5E1",
          }}
          className="px-3 py-2 flex gap-4 items-center"
        >
          <span className="w-8 opacity-60">{r.id}</span>
          <span className="flex-1">{r.desc}</span>
          <span className="w-24 text-right font-semibold">{r.value}</span>
          <span className="w-6 text-center">
            {r.type === "added" ? "+" : r.type === "modified" ? "~" : ""}
          </span>
        </div>
      ))}
      <div style={{ backgroundColor: "#0F2444" }} className="rounded-b-lg px-3 py-3 flex gap-3 mt-1">
        <button
          style={{ backgroundColor: "var(--sage)", color: "#fff" }}
          className="px-4 py-1.5 rounded text-xs font-semibold"
        >
          ✓ Confirm Changes
        </button>
        <button
          style={{ color: "#94A3B8", border: "1px solid #2D5080" }}
          className="px-4 py-1.5 rounded text-xs"
        >
          ✎ Edit
        </button>
        <button
          style={{ color: "#94A3B8", border: "1px solid #2D5080" }}
          className="px-4 py-1.5 rounded text-xs"
        >
          ✗ Reject
        </button>
      </div>
    </div>
  );
}

function Problem() {
  const pains = [
    "Did AI add the right formula, or did it hallucinate a number?",
    "Which rows changed? You'll have to compare versions manually.",
    "You can't send this to the client until you've checked everything.",
  ];

  return (
    <section style={{ backgroundColor: "var(--near-white)" }} className="px-6 py-20">
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <p style={{ color: "var(--slate)" }} className="text-sm font-semibold uppercase tracking-widest">
          Sound familiar?
        </p>
        <h2
          style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
          className="text-3xl md:text-4xl font-bold leading-snug"
        >
          You use AI to speed up your spreadsheet work. But every time you hand it
          real client data, you spend the next hour checking every cell.
        </h2>
        <div className="flex flex-col gap-3">
          {pains.map((p, i) => (
            <div
              key={i}
              style={{ backgroundColor: "#FFF8E7", borderLeft: "3px solid var(--amber)" }}
              className="px-4 py-3 rounded-r-lg"
            >
              <p style={{ color: "var(--off-black)" }} className="text-base">
                {p}
              </p>
            </div>
          ))}
        </div>
        <div
          style={{ borderLeft: "3px solid var(--steel)", backgroundColor: "#fff" }}
          className="px-4 py-3 rounded-r-lg shadow-sm"
        >
          <p style={{ color: "var(--steel)" }} className="text-base font-semibold">
            You&apos;re not slow. You&apos;re just missing a safety layer.
          </p>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  const steps = [
    {
      n: "1",
      title: "Pick a template",
      desc: "Choose from Cash Flow, P&L, or Expense Tracker — pre-validated structure included.",
    },
    {
      n: "2",
      title: "Paste your data",
      desc: "Drop in your monthly revenue, costs, or whatever you're working with.",
    },
    {
      n: "3",
      title: "Review the diff",
      desc: "AI fills the model and shows you every change with a plain-language explanation. Confirm what looks right.",
    },
  ];

  return (
    <section style={{ backgroundColor: "#fff" }} className="px-6 py-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <p style={{ color: "var(--slate)" }} className="text-sm font-semibold uppercase tracking-widest">
            How Verifi works
          </p>
          <p style={{ color: "var(--slate)" }} className="text-lg">
            <span style={{ color: "var(--off-black)", fontWeight: 600 }}>Without Verifi: </span>
            AI makes changes → you check everything → 45 minutes gone
          </p>
          <p style={{ color: "var(--sage)" }} className="text-lg font-semibold">
            <span style={{ color: "var(--off-black)" }}>With Verifi: </span>
            See the diff → confirm in 30 seconds → export to Excel
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.n} className="flex flex-col gap-3">
              <span
                style={{ color: "var(--sage)", fontFamily: "var(--font-heading)" }}
                className="text-5xl font-bold"
              >
                {s.n}
              </span>
              <h3
                style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
                className="text-xl font-semibold"
              >
                {s.title}
              </h3>
              <p style={{ color: "var(--slate)" }} className="text-base leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: "👁",
      title: "Visual diff before confirm",
      benefit: "Confirm in 30 seconds instead of reviewing for an hour.",
    },
    {
      icon: "💬",
      title: "Plain-language explanations",
      benefit: "No more guessing why AI added that row.",
    },
    {
      icon: "📋",
      title: "Pre-validated financial templates",
      benefit: "Zero risk of AI breaking your spreadsheet structure.",
    },
    {
      icon: "🔒",
      title: "Your data never stored",
      benefit: "Use it with real client data. No legal grey area.",
    },
  ];

  return (
    <section style={{ backgroundColor: "var(--near-white)" }} className="px-6 py-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <p style={{ color: "var(--slate)" }} className="text-sm font-semibold uppercase tracking-widest">
            Everything you need
          </p>
          <h2
            style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
            className="text-3xl md:text-4xl font-bold"
          >
            Built to trust AI with client data.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              style={{ backgroundColor: "#fff", border: "1px solid #E2E8F0" }}
              className="rounded-xl p-6 flex flex-col gap-3 shadow-sm"
            >
              <span className="text-3xl">{f.icon}</span>
              <h3
                style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
                className="text-lg font-semibold"
              >
                {f.title}
              </h3>
              <p style={{ color: "var(--slate)" }} className="text-base">
                &quot;{f.benefit}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proof() {
  const quotes = [
    {
      text: "I used to spend 45 minutes checking every AI-generated projection before sending it to a client. With Verifi I confirm in under a minute.",
      author: "Finance Manager, Tokyo consulting firm",
    },
    {
      text: "The diff view is exactly what I needed. I can see what AI did without opening two files and comparing them manually.",
      author: "Solo founder, Professional Services, Osaka",
    },
  ];

  return (
    <section style={{ backgroundColor: "var(--navy)" }} className="px-6 py-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-2 text-center">
          <p style={{ color: "var(--steel)" }} className="text-sm font-semibold uppercase tracking-widest">
            Built for the way you actually work
          </p>
          <span
            style={{ color: "#fff", fontFamily: "var(--font-heading)" }}
            className="text-6xl font-bold"
          >
            70%
          </span>
          <span style={{ color: "#CBD5E1" }} className="text-base">
            of users confirm AI changes without modification on their first session.
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quotes.map((q, i) => (
            <div
              key={i}
              style={{ backgroundColor: "#1E3A5F", border: "1px solid #2D5080" }}
              className="rounded-xl p-6 flex flex-col gap-4"
            >
              <p style={{ color: "#CBD5E1" }} className="text-base italic leading-relaxed">
                &quot;{q.text}&quot;
              </p>
              <p style={{ color: "var(--steel)" }} className="text-sm font-medium">
                — {q.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" style={{ backgroundColor: "#fff" }} className="px-6 py-20">
      <div className="max-w-4xl mx-auto flex flex-col gap-8 items-center text-center">
        <div className="flex flex-col gap-2">
          <p style={{ color: "var(--slate)" }} className="text-sm font-semibold uppercase tracking-widest">
            Simple pricing. No surprises.
          </p>
          <h2
            style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
            className="text-3xl md:text-4xl font-bold"
          >
            Less than one hour of your time.
          </h2>
          <p style={{ color: "var(--slate)" }} className="text-base max-w-xl mx-auto">
            A single mistake in a client deliverable can cost hours of rework — or worse, a client relationship.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div
            style={{ border: "2px solid var(--sage)", backgroundColor: "#F0F7F2" }}
            className="rounded-xl p-8 flex flex-col gap-4 text-left"
          >
            <div className="flex items-center justify-between">
              <span
                style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
                className="text-xl font-bold"
              >
                Free forever
              </span>
              <span
                style={{ backgroundColor: "var(--sage)", color: "#fff" }}
                className="text-xs px-2 py-1 rounded font-semibold"
              >
                Start here
              </span>
            </div>
            <div style={{ color: "var(--navy)", fontFamily: "var(--font-heading)" }} className="text-4xl font-bold">
              $0
            </div>
            <ul style={{ color: "var(--slate)" }} className="flex flex-col gap-2 text-sm">
              <li>✓ 3 financial templates</li>
              <li>✓ 10 exports per month</li>
              <li>✓ No signup required</li>
              <li>✓ Your data never stored</li>
            </ul>
            <a
              href="#"
              style={{ backgroundColor: "var(--sage)", color: "#fff" }}
              className="mt-2 px-6 py-3 rounded-lg font-semibold text-center hover:opacity-90 transition-opacity"
            >
              Start free
            </a>
          </div>
          <div
            style={{ border: "1px solid #E2E8F0", backgroundColor: "var(--near-white)" }}
            className="rounded-xl p-8 flex flex-col gap-4 text-left opacity-60"
          >
            <div className="flex items-center justify-between">
              <span
                style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
                className="text-xl font-bold"
              >
                Pro
              </span>
              <span
                style={{ backgroundColor: "var(--slate)", color: "#fff" }}
                className="text-xs px-2 py-1 rounded font-semibold"
              >
                Coming soon
              </span>
            </div>
            <div style={{ color: "var(--navy)", fontFamily: "var(--font-heading)" }} className="text-4xl font-bold">
              $29<span className="text-lg font-normal">/mo</span>
            </div>
            <ul style={{ color: "var(--slate)" }} className="flex flex-col gap-2 text-sm">
              <li>✓ Unlimited templates</li>
              <li>✓ Unlimited exports</li>
              <li>✓ Priority support</li>
              <li>✓ Team access</li>
            </ul>
            <button
              disabled
              style={{ backgroundColor: "#E2E8F0", color: "var(--slate)" }}
              className="mt-2 px-6 py-3 rounded-lg font-semibold cursor-not-allowed"
            >
              Join waitlist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "Is my client data safe?",
      a: "Yes. Verifi processes your data in memory only — nothing is stored on our servers. When you close the tab, it's gone. No accounts, no data retention, no legal grey area.",
    },
    {
      q: "What if AI makes a mistake?",
      a: "That's exactly what the diff is for. You review every change before it applies. If something looks wrong, reject it. AI never modifies your data without your explicit confirmation.",
    },
    {
      q: "Do I need to know how to code or use AI prompts?",
      a: "No. You pick a template, paste your data, and click Generate. The only decision you make is Confirm or Reject.",
    },
  ];

  return (
    <section style={{ backgroundColor: "var(--near-white)" }} className="px-6 py-20">
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <h2
          style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
          className="text-3xl font-bold"
        >
          Questions you&apos;re probably thinking
        </h2>
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.q}
              style={{ backgroundColor: "#fff", border: "1px solid #E2E8F0" }}
              className="rounded-xl p-6 flex flex-col gap-2 shadow-sm"
            >
              <h3
                style={{ color: "var(--off-black)", fontFamily: "var(--font-heading)" }}
                className="text-base font-semibold"
              >
                {item.q}
              </h3>
              <p style={{ color: "var(--slate)" }} className="text-base leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTAFinal() {
  return (
    <section style={{ backgroundColor: "var(--navy)" }} className="px-6 py-24 text-center">
      <div className="max-w-2xl mx-auto flex flex-col gap-6 items-center">
        <h2
          style={{ color: "#fff", fontFamily: "var(--font-heading)" }}
          className="text-3xl md:text-4xl font-bold"
        >
          Ready to send spreadsheets you actually trust?
        </h2>
        <p style={{ color: "#CBD5E1" }} className="text-lg">
          No signup. No credit card. No surprises.
        </p>
        <a
          href="#pricing"
          style={{ backgroundColor: "var(--sage)", color: "#fff" }}
          className="px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
        >
          Try Verifi free
        </a>
        <p style={{ color: "var(--slate)" }} className="text-sm">
          3 financial templates ready to go. Your data never leaves this page.
        </p>
      </div>
    </section>
  );
}
