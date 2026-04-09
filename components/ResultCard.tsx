"use client";

import { PredictionResult } from "@/app/page";

interface Props {
  result: PredictionResult;
  image: string;
  onReset: () => void;
}

export default function ResultCard({ result, image, onReset }: Props) {
  if (!result) return null;

  const isMalignant = result.label === "Malignant";
  const pct = Math.round(result.confidence * 100);

  const accentColor = isMalignant ? "#ff4d6d" : "#00ffe0";
  const glowClass = isMalignant ? "glow-danger" : "glow-accent";
  const gradientClass = isMalignant ? "gradient-text-danger" : "gradient-text";

  return (
    <div className="animate-fade-in-up space-y-4">
      {/* Main result card */}
      <div className={`glass rounded-2xl overflow-hidden border ${isMalignant ? "border-red-500/20" : "border-[#00ffe0]/20"} ${glowClass}`}>
        {/* Image + overlay badge */}
        <div className="relative">
          <img
            src={image}
            alt="Analyzed lesion"
            className="w-full max-h-56 object-cover"
            style={{ filter: "brightness(0.7) saturate(0.8)" }}
          />
          {/* Gradient scrim */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, #080b10 0%, transparent 60%)`,
            }}
          />
          {/* Result badge */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/50 mb-1">
                Classification
              </p>
              <h2
                className={`font-display text-4xl font-extrabold ${gradientClass}`}
              >
                {result.label}
              </h2>
            </div>
            {/* Confidence circle */}
            <ConfidenceRing pct={pct} color={accentColor} />
          </div>
        </div>

        {/* Details */}
        <div className="p-5 space-y-5">
          {/* Probability bars */}
          <div>
            <p className="text-xs uppercase tracking-widest text-white/30 mb-3">
              Class probabilities
            </p>
            <div className="space-y-3">
              <ProbBar
                label="Benign"
                value={result.probabilities.benign}
                color="#00ffe0"
              />
              <ProbBar
                label="Malignant"
                value={result.probabilities.malignant}
                color="#ff4d6d"
              />
            </div>
          </div>

          {/* Warning for malignant */}
          {isMalignant && (
            <div className="rounded-xl px-4 py-3 border border-red-500/20 bg-red-500/5 text-sm text-red-300/80 leading-relaxed">
              <span className="font-semibold text-red-400">⚠ High-risk indicator detected.</span>{" "}
              Please consult a dermatologist promptly for a professional evaluation.
            </div>
          )}

          {/* Safe message */}
          {!isMalignant && (
            <div className="rounded-xl px-4 py-3 border border-[#00ffe0]/15 bg-[#00ffe0]/5 text-sm text-[#00ffe0]/70 leading-relaxed">
              <span className="font-semibold text-[#00ffe0]/90">✓ Low-risk indicators.</span>{" "}
              No malignant features strongly detected. Regular skin monitoring is still advised.
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 py-3.5 rounded-xl glass border border-white/10 text-sm font-medium text-white/60 hover:text-white/90 hover:border-white/20 transition-all"
        >
          ← Analyze another
        </button>
        <button
          onClick={() => window.print()}
          className="px-5 py-3.5 rounded-xl glass border border-white/10 text-sm font-medium text-white/40 hover:text-white/70 transition-all"
        >
          Save report
        </button>
      </div>
    </div>
  );
}

/* Confidence donut ring */
function ConfidenceRing({ pct, color }: { pct: number; color: string }) {
  const r = 26;
  const circ = 2 * Math.PI * r;
  const fill = (pct / 100) * circ;

  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="5" fill="none" />
        <circle
          cx="40" cy="40" r={r}
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeDasharray={`${fill} ${circ - fill}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
      </svg>
      <div className="text-center">
        <span className="font-display text-base font-bold text-white">{pct}%</span>
        <p className="text-[9px] text-white/30 uppercase tracking-wider leading-none mt-0.5">conf.</p>
      </div>
    </div>
  );
}

/* Probability bar */
function ProbBar({ label, value, color }: { label: string; value: number; color: string }) {
  const pct = Math.round(value * 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-white/50">{label}</span>
        <span className="font-medium" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full progress-fill"
          style={{ width: `${pct}%`, background: color, opacity: 0.8 }}
        />
      </div>
    </div>
  );
}
