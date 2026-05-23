import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Brand tokens
const NAVY = "#0F2444";
const STEEL = "#3A70A8";
const SAGE = "#5F8A6B";
const AMBER = "#D4860A";
const WHITE = "#FFFFFF";
const MUTED = "#CBD5E1";
const SLATE = "#6B7A90";

const HEADING = "system-ui, sans-serif";
const MONO = "monospace";

// ─── Timing (25s @ 30fps = 750 frames) ───────────────────────────────────────
const T = {
  logo:     { in: 0,   out: 50  },  // 0–1.7s   Verifi intro
  problem:  { in: 50,  out: 210 },  // 1.7–7s   Raw data / the problem
  loading:  { in: 210, out: 330 },  // 7–11s    AI processing
  diff:     { in: 330, out: 570 },  // 11–19s   Diff view builds
  confirm:  { in: 570, out: 680 },  // 19–22.7s Confirm action
  tagline:  { in: 680, out: 750 },  // 22.7–25s Tagline
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function fade(frame: number, inF: number, outF: number, dur = 15) {
  return interpolate(
    frame,
    [inF, inF + dur, outF - dur, outF],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
}

function slideUp(frame: number, startF: number, dur = 20) {
  const progress = interpolate(frame, [startF, startF + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return interpolate(progress, [0, 1], [24, 0]);
}

// ─── Scenes ──────────────────────────────────────────────────────────────────

function LogoScene({ frame }: { frame: number }) {
  const opacity = fade(frame, T.logo.in, T.logo.out, 12);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: NAVY,
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      <span
        style={{
          fontFamily: HEADING,
          fontSize: 64,
          fontWeight: 800,
          color: WHITE,
          letterSpacing: -1,
        }}
      >
        Verifi
      </span>
    </AbsoluteFill>
  );
}

const RAW_ROWS = [
  ["Jan", "Revenue", "48230", "Costs", "29100", "Net", "=B-D"],
  ["Feb", "Revenue", "51440", "Costs", "31200", "Net", "=B-D"],
  ["Mar", "Revenue", "???",   "Costs", "33100", "Net", "???"],
  ["Q1",  "Total",  "=SUM",  "",      "",      "Margin", "#REF!"],
  ["Apr", "Forecast","—",    "Budget","34000", "Delta",  "—"],
  ["May", "Forecast","—",    "Budget","35500", "Delta",  "—"],
];

function ProblemScene({ frame }: { frame: number }) {
  const opacity = fade(frame, T.problem.in, T.problem.out);
  const labelOpacity = interpolate(frame, [T.problem.in + 40, T.problem.in + 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, opacity, padding: 60 }}>
      <p
        style={{
          fontFamily: HEADING,
          fontSize: 20,
          color: SLATE,
          fontWeight: 600,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 24,
        }}
      >
        The problem
      </p>

      {/* Raw spreadsheet grid */}
      <div
        style={{
          backgroundColor: "#0A1929",
          borderRadius: 12,
          padding: 20,
          fontFamily: MONO,
          fontSize: 13,
          color: MUTED,
          border: "1px solid #1E3A5F",
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "flex",
            gap: 0,
            backgroundColor: "#1E3A5F",
            padding: "8px 12px",
            borderRadius: 6,
            marginBottom: 4,
            color: SLATE,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {["Period","","Raw","","Budget","","Formula"].map((h, i) => (
            <span key={i} style={{ flex: i === 0 ? "0 0 60px" : 1 }}>{h}</span>
          ))}
        </div>
        {RAW_ROWS.map((row, ri) => (
          <div
            key={ri}
            style={{
              display: "flex",
              gap: 0,
              padding: "7px 12px",
              borderBottom: "1px solid #0F2444",
              color: row[2] === "???" || row[2] === "#REF!" || row[2] === "—"
                ? "#EF4444"
                : row[2] === "=SUM" || row[2] === "=B-D"
                ? AMBER
                : MUTED,
            }}
          >
            {row.map((cell, ci) => (
              <span key={ci} style={{ flex: ci === 0 ? "0 0 60px" : 1 }}>{cell}</span>
            ))}
          </div>
        ))}
      </div>

      {/* Label */}
      <p
        style={{
          fontFamily: HEADING,
          fontSize: 22,
          color: WHITE,
          fontWeight: 700,
          marginTop: 32,
          opacity: labelOpacity,
        }}
      >
        Which cells did AI change? You have to check every single one.
      </p>
    </AbsoluteFill>
  );
}

function LoadingScene({ frame }: { frame: number }) {
  const opacity = fade(frame, T.loading.in, T.loading.out);
  const dotCount = Math.floor(interpolate(frame, [T.loading.in, T.loading.out], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })) % 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: NAVY,
        opacity,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* Spinner ring */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          border: `4px solid ${STEEL}`,
          borderTopColor: SAGE,
          transform: `rotate(${interpolate(frame, [T.loading.in, T.loading.out], [0, 720])}deg)`,
        }}
      />
      <p
        style={{
          fontFamily: HEADING,
          fontSize: 28,
          color: WHITE,
          fontWeight: 700,
        }}
      >
        AI is analyzing your data{".".repeat(dotCount)}
      </p>
      <p style={{ fontFamily: HEADING, fontSize: 16, color: SLATE }}>
        Building your cash flow model
      </p>
    </AbsoluteFill>
  );
}

const DIFF_ROWS = [
  { id: "001", desc: "Revenue Q1",          value: "$42,000",   type: "unchanged" },
  { id: "002", desc: "Operating costs",     value: "$18,500",   type: "unchanged" },
  { id: "003", desc: "Q3 projected revenue",value: "$51,000",   type: "added",    label: "AI added" },
  { id: "004", desc: "Gross margin",        value: "38%",       type: "modified", label: "34% → 38%" },
  { id: "005", desc: "6-month runway",      value: "8.2 months",type: "added",    label: "AI added" },
];

function DiffScene({ frame }: { frame: number }) {
  const { fps } = useVideoConfig();
  const opacity = fade(frame, T.diff.in, T.diff.out);

  // Each row appears sequentially
  const rowDelay = 18;

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, opacity, padding: 60 }}>
      <p
        style={{
          fontFamily: HEADING,
          fontSize: 20,
          color: SAGE,
          fontWeight: 600,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        Preview — what AI will change
      </p>
      <p style={{ fontFamily: HEADING, fontSize: 16, color: SLATE, marginBottom: 28 }}>
        Review every edit before it applies. Nothing changes without your OK.
      </p>

      {/* Diff table */}
      <div
        style={{
          backgroundColor: "#0A1929",
          borderRadius: 12,
          overflow: "hidden",
          border: "1px solid #1E3A5F",
          fontFamily: MONO,
          fontSize: 14,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            backgroundColor: "#0F2444",
            padding: "10px 16px",
            color: SLATE,
            fontSize: 12,
            fontWeight: 700,
            gap: 8,
          }}
        >
          <span style={{ width: 40 }}>ID</span>
          <span style={{ flex: 1 }}>Description</span>
          <span style={{ width: 120, textAlign: "right" }}>Value</span>
          <span style={{ width: 100, textAlign: "right" }}>Note</span>
          <span style={{ width: 24, textAlign: "center" }}>±</span>
        </div>

        {DIFF_ROWS.map((row, ri) => {
          const rowFrame = T.diff.in + ri * rowDelay;
          const rowOpacity = interpolate(frame, [rowFrame, rowFrame + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const rowY = interpolate(frame, [rowFrame, rowFrame + 12], [10, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const bg =
            row.type === "added"    ? "rgba(95,138,107,0.15)" :
            row.type === "modified" ? "rgba(212,134,10,0.12)" :
            "transparent";
          const borderColor =
            row.type === "added"    ? SAGE  :
            row.type === "modified" ? AMBER :
            "transparent";
          const textColor =
            row.type === "added"    ? "#86EFAC" :
            row.type === "modified" ? "#FCD34D" :
            MUTED;

          return (
            <div
              key={row.id}
              style={{
                display: "flex",
                gap: 8,
                padding: "11px 16px",
                backgroundColor: bg,
                borderLeft: `3px solid ${borderColor}`,
                opacity: rowOpacity,
                transform: `translateY(${rowY}px)`,
                color: textColor,
                borderBottom: "1px solid #0F2444",
                alignItems: "center",
              }}
            >
              <span style={{ width: 40, opacity: 0.5, fontSize: 12 }}>{row.id}</span>
              <span style={{ flex: 1 }}>{row.desc}</span>
              <span style={{ width: 120, textAlign: "right", fontWeight: 700 }}>{row.value}</span>
              <span style={{ width: 100, textAlign: "right", fontSize: 11, opacity: 0.8 }}>
                {row.label ?? ""}
              </span>
              <span style={{ width: 24, textAlign: "center" }}>
                {row.type === "added" ? "+" : row.type === "modified" ? "~" : ""}
              </span>
            </div>
          );
        })}
      </div>

      {/* Explanation */}
      {(() => {
        const explainOpacity = interpolate(frame, [T.diff.in + 100, T.diff.in + 120], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <p
            style={{
              fontFamily: HEADING,
              fontSize: 15,
              color: MUTED,
              marginTop: 20,
              opacity: explainOpacity,
              fontStyle: "italic",
            }}
          >
            Why? Based on your Q1–Q2 average and seasonal trend.
          </p>
        );
      })()}
    </AbsoluteFill>
  );
}

function ConfirmScene({ frame }: { frame: number }) {
  const { fps } = useVideoConfig();
  const opacity = fade(frame, T.confirm.in, T.confirm.out);

  const btnProgress = spring({
    frame: frame - T.confirm.in,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const checkOpacity = interpolate(frame, [T.confirm.in + 30, T.confirm.in + 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btnScale = interpolate(frame, [T.confirm.in, T.confirm.in + 8], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isConfirmed = frame > T.confirm.in + 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: NAVY,
        opacity,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 32,
      }}
    >
      {!isConfirmed ? (
        <>
          <p style={{ fontFamily: HEADING, fontSize: 24, color: MUTED, fontWeight: 600 }}>
            Everything looks right.
          </p>
          <div
            style={{
              backgroundColor: SAGE,
              color: WHITE,
              fontFamily: HEADING,
              fontWeight: 700,
              fontSize: 22,
              padding: "18px 48px",
              borderRadius: 12,
              transform: `scale(${btnScale})`,
              boxShadow: `0 0 32px ${SAGE}66`,
            }}
          >
            ✓ Confirm Changes
          </div>
        </>
      ) : (
        <>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              backgroundColor: SAGE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: checkOpacity,
              fontSize: 40,
            }}
          >
            ✓
          </div>
          <p
            style={{
              fontFamily: HEADING,
              fontSize: 28,
              color: WHITE,
              fontWeight: 700,
              opacity: checkOpacity,
            }}
          >
            Changes confirmed.
          </p>
          <p style={{ fontFamily: HEADING, fontSize: 16, color: SLATE, opacity: checkOpacity }}>
            Ready to export to Excel.
          </p>
        </>
      )}
    </AbsoluteFill>
  );
}

function TaglineScene({ frame }: { frame: number }) {
  const opacity = fade(frame, T.tagline.in, T.tagline.out, 10);
  const logoY = slideUp(frame, T.tagline.in, 20);
  const subY = slideUp(frame, T.tagline.in + 10, 20);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: NAVY,
        opacity,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <span
        style={{
          fontFamily: HEADING,
          fontSize: 72,
          fontWeight: 800,
          color: WHITE,
          letterSpacing: -2,
          transform: `translateY(${logoY}px)`,
        }}
      >
        Verifi
      </span>
      <span
        style={{
          fontFamily: HEADING,
          fontSize: 22,
          color: MUTED,
          fontWeight: 400,
          transform: `translateY(${subY}px)`,
        }}
      >
        See every change. Send with confidence.
      </span>
    </AbsoluteFill>
  );
}

// ─── Main composition ─────────────────────────────────────────────────────────
export function HeroVideo() {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <LogoScene   frame={frame} />
      <ProblemScene frame={frame} />
      <LoadingScene frame={frame} />
      <DiffScene   frame={frame} />
      <ConfirmScene frame={frame} />
      <TaglineScene frame={frame} />
    </AbsoluteFill>
  );
}
