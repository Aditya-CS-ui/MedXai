"use client";

import { useState, useRef, useCallback } from "react";
import ResultCard from "@/components/ResultCard";
import UploadZone from "@/components/UploadZone";
import Header from "@/components/Header";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export type PredictionResult = {
  label: "Benign" | "Malignant";
  confidence: number;
  probabilities: { benign: number; malignant: number };
} | null;

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<PredictionResult>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((f: File, preview: string) => {
    setFile(f);
    setImage(preview);
    setResult(null);
    setError(null);
  }, []);

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(
        process.env.NEXT_PUBLIC_API_URL + "/predict",
        { method: "POST", body: formData }
      );
      if (!res.ok) throw new Error("Analysis failed. Please try again.");
      const data = await res.json();
      setResult(data);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-[#080b10] text-white font-body overflow-x-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#00ffe0]/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#0ea5e9]/5 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <Header />
        <DisclaimerBanner />

        <div className="mt-10 space-y-6">
          {!result ? (
            <UploadZone
              image={image}
              loading={loading}
              error={error}
              onImageSelect={handleImageSelect}
              onAnalyze={handleAnalyze}
              onReset={handleReset}
            />
          ) : (
            <ResultCard
              result={result}
              image={image!}
              onReset={handleReset}
            />
          )}
        </div>

        <footer className="mt-20 text-center text-xs text-white/20 tracking-widest uppercase">
          DermAI © {new Date().getFullYear()} — For educational use only
        </footer>
      </div>
    </main>
  );
}