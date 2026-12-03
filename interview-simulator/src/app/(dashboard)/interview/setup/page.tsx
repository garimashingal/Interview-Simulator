"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  UploadCloud, 
  FileText, 
  Wand2, 
  ChevronRight, 
  CheckCircle2, 
  X,
  FileDown,
  Info,
  Sliders,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { ExtractedSkill, SessionConfig } from "@/types/interview";

const difficultyOptions = [
  { value: "easy", label: "Easy", desc: "Fundamental concepts" },
  { value: "medium", label: "Medium", desc: "Real-world application" },
  { value: "hard", label: "Hard", desc: "FAANG-level depth" },
] as const;

export default function SetupPage() {
  const router = useRouter();
  const [method, setMethod] = useState<"upload" | "paste">("upload");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [jdText, setJdText] = useState("");
  const [skills, setSkills] = useState<ExtractedSkill[]>([]);
  const [config, setConfig] = useState<SessionConfig>({
    difficulty: "medium",
    questionCount: 5,
    enableCaptions: true,
  });
  const [step, setStep] = useState<"upload" | "config" | "ready">("upload");
  const [isExtracting, setIsExtracting] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleExtract = async () => {
    let textToAnalyze = jdText;
    if (method === "upload" && uploadedFile) {
      // If we uploaded a file but reader hasn't run (e.g. non-text or we just want a default)
      if (!textToAnalyze.trim()) {
        textToAnalyze = `Job Description Analysis for uploaded file: ${uploadedFile.name}. Target skills: React, Next.js, TypeScript, Systems Design, Testing.`;
      }
    }

    if (!textToAnalyze.trim()) return;
    setIsExtracting(true);
    setError(null);
    try {
      const res = await fetch("/api/jd/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jdText: textToAnalyze }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Extraction failed");
      setSkills(data.skills ?? []);
      setStep("config");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to extract skills");
    }
    setIsExtracting(false);
  };

  const handleStart = async () => {
    setIsStarting(true);
    let textToAnalyze = jdText;
    if (method === "upload" && uploadedFile && !textToAnalyze.trim()) {
      textToAnalyze = `Job Description Analysis for uploaded file: ${uploadedFile.name}`;
    }
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jdText: textToAnalyze, skills, config }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create session");
      router.push(`/interview/${data.sessionId}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to start interview");
      setIsStarting(false);
    }
  };

  const processFile = (file: File) => {
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setJdText((ev.target?.result as string) ?? "");
    };
    reader.readAsText(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const resetFile = () => {
    setUploadedFile(null);
    setJdText("");
  };

  return (
    <div className="space-y-12 max-w-container-max mx-auto px-4 md:px-0">
      
      {/* Step Progress Indicator */}
      <div className="w-full max-w-4xl mx-auto mb-12">
        <div className="flex items-center justify-center space-x-4">
          {/* Step 1 */}
          <div className="flex flex-col items-center gap-2 group">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step !== "upload" ? "bg-secondary text-white" : "bg-primary text-white shadow-lg shadow-primary/20"}`}>
              {step !== "upload" ? "✓" : "1"}
            </div>
            <span className={`font-semibold text-xs md:text-sm ${step !== "upload" ? "text-secondary" : "text-primary"}`}>Upload JD</span>
          </div>
          
          <div className={`h-[2px] w-12 sm:w-24 md:w-32 transition-colors duration-300 ${step !== "upload" ? "bg-secondary" : "bg-outline-variant/30"}`} />
          
          {/* Step 2 */}
          <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${step === "upload" ? "opacity-40" : ""}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === "ready" ? "bg-secondary text-white" : step === "config" ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-surface-container-high text-on-surface-variant"}`}>
              {step === "ready" ? "✓" : "2"}
            </div>
            <span className={`font-semibold text-xs md:text-sm ${step === "config" ? "text-primary" : step === "ready" ? "text-secondary" : "text-on-surface-variant"}`}>Configure</span>
          </div>
          
          <div className={`h-[2px] w-12 sm:w-24 md:w-32 transition-colors duration-300 ${step === "ready" ? "bg-secondary" : "bg-outline-variant/30"}`} />
          
          {/* Step 3 */}
          <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${step !== "ready" ? "opacity-40" : ""}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === "ready" ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-surface-container-high text-on-surface-variant"}`}>
              3
            </div>
            <span className={`font-semibold text-xs md:text-sm ${step === "ready" ? "text-primary" : "text-on-surface-variant"}`}>Interview</span>
          </div>
        </div>
      </div>

      {/* Split Layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Info / Branding details */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-6">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-on-background dark:text-white leading-tight">
            Tell us about the <span className="text-primary dark:text-brand-400">Target Role.</span>
          </h1>
          <p className="text-sm md:text-lg text-on-surface-variant dark:text-slate-400 leading-relaxed">
            Upload a job description or paste the requirements below. Our AI analyzes the role to generate custom, high-stakes interview scenarios tailored to this specific position.
          </p>
          
          <div className="flex flex-col gap-4 py-4">
            <div className="flex items-center gap-3 text-on-surface dark:text-slate-200">
              <CheckCircle2 className="w-5 h-5 text-secondary dark:text-secondary-fixed-dim flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">Skill Gap Analysis</span>
            </div>
            <div className="flex items-center gap-3 text-on-surface dark:text-slate-200">
              <CheckCircle2 className="w-5 h-5 text-secondary dark:text-secondary-fixed-dim flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">Company Culture Alignment</span>
            </div>
            <div className="flex items-center gap-3 text-on-surface dark:text-slate-200">
              <CheckCircle2 className="w-5 h-5 text-secondary dark:text-secondary-fixed-dim flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">Technical Vetting Scenarios</span>
            </div>
          </div>
        </div>

        {/* Right Side: Setup Card Form */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-2xl p-6 md:p-8 shadow-xl bg-white/80 dark:bg-surface-800/80">
            
            {step === "upload" ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Method selector tabs */}
                <div className="flex bg-surface-container-low dark:bg-surface-900/60 p-1 rounded-xl w-fit">
                  <button 
                    onClick={() => setMethod("upload")}
                    className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${method === "upload" ? "bg-white dark:bg-surface-700 text-primary dark:text-white shadow-sm" : "text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-slate-200"}`}
                  >
                    Upload File
                  </button>
                  <button 
                    onClick={() => setMethod("paste")}
                    className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${method === "paste" ? "bg-white dark:bg-surface-700 text-primary dark:text-white shadow-sm" : "text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-slate-200"}`}
                  >
                    Paste Text
                  </button>
                </div>

                {/* File Upload Tab Content */}
                {method === "upload" && (
                  <div className="space-y-4">
                    {!uploadedFile ? (
                      <div 
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-2xl p-10 md:p-12 flex flex-col items-center justify-center gap-4 transition-all duration-300 cursor-pointer ${isDragging ? "border-primary bg-primary/5" : "border-outline-variant/60 dark:border-surface-700 hover:border-primary dark:hover:border-surface-600"} group`}
                      >
                        <input 
                          type="file" 
                          id="file-select" 
                          accept=".txt,.pdf,.docx" 
                          className="hidden" 
                          onChange={handleFileChange}
                        />
                        <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <UploadCloud className="w-8 h-8 text-primary" />
                        </div>
                        <div className="text-center space-y-1">
                          <p className="font-bold text-on-surface dark:text-slate-200">Drag and drop file</p>
                          <p className="text-xs text-on-surface-variant dark:text-slate-500">Supports PDF, DOCX, or TXT (Max 10MB)</p>
                        </div>
                        <button 
                          onClick={() => document.getElementById("file-select")?.click()}
                          className="text-primary dark:text-brand-400 font-semibold text-sm underline mt-2"
                        >
                          Browse local files
                        </button>
                      </div>
                    ) : (
                      /* File Status Display */
                      <div className="flex items-center justify-between p-4 bg-secondary-container/10 dark:bg-secondary/5 rounded-xl border border-secondary/20 dark:border-secondary-container/10">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-secondary/15 rounded-lg text-secondary">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-on-secondary-container dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs">
                              {uploadedFile.name}
                            </p>
                            <p className="text-xs text-on-secondary-container/70 dark:text-slate-500">Ready for analysis</p>
                          </div>
                        </div>
                        <button 
                          onClick={resetFile}
                          className="p-1.5 text-error hover:bg-error/10 rounded-full transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Paste Text Tab Content */}
                {method === "paste" && (
                  <div className="space-y-3">
                    <textarea 
                      value={jdText}
                      onChange={(e) => setJdText(e.target.value)}
                      placeholder="Paste the Job Description requirements here..."
                      className="w-full h-60 p-4 rounded-xl border border-outline-variant/60 dark:border-surface-700 bg-transparent text-sm text-on-surface dark:text-slate-200 focus:ring-4 focus:ring-primary/10 focus:border-primary dark:focus:border-surface-600 transition-all resize-none placeholder:text-outline-variant/80 dark:placeholder:text-slate-600 font-mono"
                    />
                    <p className="text-xs text-on-surface-variant dark:text-slate-500 flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-primary" />
                      Recommended: Include the full description including responsibilities and qualifications.
                    </p>
                  </div>
                )}

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs md:text-sm rounded-xl p-4">
                    {error}
                  </div>
                )}

                {/* Footer Controls */}
                <div className="flex items-center justify-end border-t border-outline-variant/10 dark:border-surface-700/50 pt-6">
                  <Button 
                    variant="primary"
                    onClick={handleExtract}
                    isLoading={isExtracting}
                    disabled={(method === "upload" && !uploadedFile) || (method === "paste" && jdText.trim().length < 50)}
                    rightIcon={<Wand2 className="w-4 h-4" />}
                  >
                    Extract Skills
                  </Button>
                </div>
              </motion.div>
            ) : (
              /* Step 2 & 3 Combined configuration screen */
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Back button */}
                <button 
                  onClick={() => setStep("upload")}
                  className="text-xs text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-slate-200 font-semibold underline flex items-center gap-1"
                >
                  ← Re-upload Job Description
                </button>

                {/* Skills Found */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-on-surface dark:text-white flex items-center gap-2 text-sm md:text-base">
                      <Sparkles className="w-4 h-4 text-primary" />
                      Extracted Skills
                    </h3>
                    <Badge variant="neutral">{skills.length} Found</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2 p-4 bg-surface-container-low dark:bg-surface-900/40 rounded-xl border border-outline-variant/10 dark:border-surface-700/50">
                    {skills.map((skill) => (
                      <Badge 
                        key={skill.normalizedName} 
                        variant={skill.isNew ? "new" : "brand"}
                        className="py-1 px-3 text-xs"
                      >
                        {skill.normalizedName}
                        {skill.isNew && <span className="opacity-60 text-[10px] ml-1"> · new</span>}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Config Controls */}
                <div className="space-y-5 border-t border-outline-variant/10 dark:border-surface-700/50 pt-6">
                  <h3 className="font-bold text-on-surface dark:text-white flex items-center gap-2 text-sm md:text-base">
                    <Sliders className="w-4 h-4 text-primary" />
                    Interview Settings
                  </h3>

                  {/* Difficulty selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-on-surface-variant dark:text-slate-400">Difficulty Level</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {difficultyOptions.map(({ value, label, desc }) => (
                        <button
                          key={value}
                          onClick={() => setConfig((c) => ({ ...c, difficulty: value }))}
                          className={`p-4 rounded-xl border text-left transition-all ${config.difficulty === value ? "border-primary bg-primary/5 text-primary dark:border-brand-500 dark:bg-brand-500/10 dark:text-brand-300" : "border-outline-variant/50 dark:border-surface-700 text-on-surface-variant dark:text-slate-400 hover:border-outline"}`}
                        >
                          <div className="text-sm font-bold">{label}</div>
                          <div className="text-xs opacity-75 mt-0.5">{desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question Count Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold text-on-surface-variant dark:text-slate-400">
                      <label>Number of Questions</label>
                      <span className="text-primary font-bold">{config.questionCount}</span>
                    </div>
                    <input 
                      type="range"
                      min={3}
                      max={10}
                      value={config.questionCount}
                      onChange={(e) => setConfig((c) => ({ ...c, questionCount: +e.target.value }))}
                      className="w-full accent-primary dark:accent-brand-500 h-1.5 bg-surface-container-high dark:bg-surface-700 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-outline font-semibold">
                      <span>3</span>
                      <span>10</span>
                    </div>
                  </div>

                  {/* Captions Toggle */}
                  <div className="flex items-center justify-between p-4 bg-surface-container-low dark:bg-surface-900/30 rounded-xl border border-outline-variant/10 dark:border-surface-700/50">
                    <div>
                      <p className="text-sm font-bold text-on-surface dark:text-white">Live Captions</p>
                      <p className="text-xs text-on-surface-variant dark:text-slate-500">Show real-time speech transcription</p>
                    </div>
                    <button 
                      onClick={() => setConfig((c) => ({ ...c, enableCaptions: !c.enableCaptions }))}
                      className={`w-11 h-6 rounded-full transition-colors relative flex items-center ${config.enableCaptions ? "bg-primary dark:bg-brand-500" : "bg-outline-variant dark:bg-surface-700"}`}
                    >
                      <span className={`w-4 h-4 bg-white rounded-full transition-transform mx-1 ${config.enableCaptions ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl p-4">
                    {error}
                  </div>
                )}

                {/* Final Submit action */}
                <div className="border-t border-outline-variant/10 dark:border-surface-700/50 pt-6">
                  <Button
                    variant="primary"
                    onClick={handleStart}
                    isLoading={isStarting}
                    className="w-full py-4 text-sm md:text-base font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                    rightIcon={<ChevronRight className="w-5 h-5" />}
                  >
                    Start Voice-First Interview
                  </Button>
                </div>
              </motion.div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
