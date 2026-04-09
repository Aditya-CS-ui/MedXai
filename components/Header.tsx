"use client";

export default function Header() {
  return (
    <header className="animate-fade-in-up">
      {/* Logo mark */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00ffe0] to-[#0ea5e9] opacity-20 blur-sm" />
          <div className="relative w-full h-full rounded-xl border border-[#00ffe0]/30 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"
                fill="url(#logoGrad)"
              />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="24" y2="24">
                  <stop stopColor="#00ffe0" />
                  <stop offset="1" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div>
          <span className="font-display text-xl font-800 tracking-tight text-white">
            Derm<span className="gradient-text">AI</span>
          </span>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-medium mt-0.5">
            Lesion Analysis System
          </p>
        </div>

        {/* Version badge */}
        <div className="ml-auto glass px-3 py-1 rounded-full text-[10px] text-white/40 tracking-widest uppercase border border-white/10">
          Beta v1.0
        </div>
      </div>

      {/* Hero text */}
      <div className="mt-10 mb-2">
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight">
          Detect skin lesions
          <br />
          <span className="gradient-text">with AI precision</span>
        </h1>
        <p className="mt-4 text-white/50 text-base max-w-lg leading-relaxed">
          Upload a dermoscopic image. Our hybrid CNN + SVM/Random Forest model
          analyzes it for signs of malignancy in seconds.
        </p>
      </div>

      {/* Stats row */}
      <div className="mt-8 flex gap-6 flex-wrap">
        {[
          { label: "Training images", value: "10,015" },
          { label: "Model accuracy", value: "~90%" },
          { label: "Inference time", value: "<2s" },
        ].map((s) => (
          <div key={s.label} className="glass px-4 py-3 rounded-xl">
            <div className="font-display text-lg font-bold gradient-text">{s.value}</div>
            <div className="text-[11px] text-white/35 mt-0.5 uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>
    </header>
  );
}
