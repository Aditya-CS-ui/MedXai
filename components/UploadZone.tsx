"use client";

import { useCallback, useRef, useState } from "react";

interface Props {
  image: string | null;
  loading: boolean;
  error: string | null;
  onImageSelect: (file: File, preview: string) => void;
  onAnalyze: () => void;
  onReset: () => void;
}

export default function UploadZone({
  image, loading, error, onImageSelect, onAnalyze, onReset,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const processFile = (f: File) => {
    if (!f.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => onImageSelect(f, e.target?.result as string);
    reader.readAsDataURL(f);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) processFile(f);
  }, []);

  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
      {!image ? (
        /* Drop zone */
        <div
          className={`glass rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer ${
            dragging ? "drag-active" : "border-white/10 hover:border-white/20"
          }`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onClick={() => inputRef.current?.click()}
          style={{ minHeight: 280 }}
        >
          <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
            {/* Icon */}
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center border border-white/10">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-8.5 13l-3-3.5 2-2.5 1.5 2 3-3.5 3.5 4.5h-7z"
                    fill="white"
                    fillOpacity="0.15"
                  />
                  <path d="M12 8v4M12 12l-2-2M12 12l2-2" stroke="#00ffe0" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              {dragging && (
                <div className="absolute inset-0 rounded-2xl border-2 border-[#00ffe0]/40 pulse-ring" />
              )}
            </div>

            <p className="font-display text-lg font-semibold text-white/80 mb-2">
              Drop your image here
            </p>
            <p className="text-sm text-white/35 mb-6">
              or click to browse · JPG, PNG, JPEG · Max 10MB
            </p>
            <button className="px-6 py-2.5 rounded-full text-sm font-medium bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/60">
              Browse files
            </button>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) processFile(f); }}
          />
        </div>
      ) : (
        /* Image preview + analyze */
        <div className="space-y-4">
          <div className="glass rounded-2xl overflow-hidden border border-white/10">
            {/* Image header bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
              <span className="text-xs text-white/40 uppercase tracking-widest">Image loaded</span>
              <button
                onClick={onReset}
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                ✕ Remove
              </button>
            </div>

            {/* Preview */}
            <div className="relative">
              <img
                src={image}
                alt="Uploaded lesion"
                className="w-full max-h-72 object-cover"
              />

              {/* Loading overlay */}
              {loading && (
                <div className="absolute inset-0 bg-[#080b10]/80 flex flex-col items-center justify-center backdrop-blur-sm">
                  <div className="relative w-16 h-16 mb-4">
                    {/* Spinner ring */}
                    <svg className="animate-spin w-full h-full" viewBox="0 0 64 64">
                      <circle
                        cx="32" cy="32" r="28"
                        stroke="rgba(0,255,224,0.15)"
                        strokeWidth="2"
                        fill="none"
                      />
                      <circle
                        cx="32" cy="32" r="28"
                        stroke="#00ffe0"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="44 132"
                        strokeLinecap="round"
                      />
                    </svg>
                    {/* Scan line */}
                    <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00ffe0] to-transparent scan-line" />
                  </div>
                  <p className="text-sm font-medium text-[#00ffe0]">Analyzing...</p>
                  <p className="text-xs text-white/30 mt-1">Running hybrid CNN + SVM model</p>
                </div>
              )}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="glass rounded-xl px-4 py-3 border border-red-500/20 text-red-400 text-sm">
              ⚠ {error}
            </div>
          )}

          {/* Analyze button */}
          {!loading && (
            <button
              onClick={onAnalyze}
              className="w-full py-4 rounded-2xl font-display font-semibold text-base relative overflow-hidden group transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #00ffe0 0%, #0ea5e9 100%)",
                color: "#080b10",
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Analyze Lesion
              </span>
              {/* Shimmer */}
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
