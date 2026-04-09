"use client";

export default function DisclaimerBanner() {
  return (
    <div className="mt-8 flex items-start gap-3 glass rounded-xl px-4 py-3 border border-yellow-400/10 animate-fade-in-up"
      style={{ animationDelay: "0.1s" }}>
      <div className="mt-0.5 flex-shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L1 21h22L12 2zm0 3.5L20.5 19h-17L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"
            fill="#facc15"
            fillOpacity="0.7"
          />
        </svg>
      </div>
      <p className="text-xs text-white/40 leading-relaxed">
        <span className="text-yellow-400/70 font-medium">Educational use only. </span>
        This tool does not replace professional medical diagnosis. Always consult a licensed
        dermatologist for clinical evaluation of skin lesions.
      </p>
    </div>
  );
}
