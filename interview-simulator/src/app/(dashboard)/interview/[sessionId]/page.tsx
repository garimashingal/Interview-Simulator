"use client";
import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  ChevronRight,
  Brain,
  Timer,
  X,
  Sparkles,
  Award,
  MessageSquare,
  Volume2
} from "lucide-react";
import { useWebSpeech } from "@/hooks/useWebSpeech";
import { useWebcam } from "@/hooks/useWebcam";
import { useInterviewStore } from "@/store/interviewStore";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";

export default function InterviewRoom() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.sessionId as string;

  const {
    session,
    currentQuestion,
    currentQuestionIndex,
    setSession,
    nextQuestion,
    addAnswer,
    setIsLoading,
    captions,
    setCaptions,
    isSpeaking,
    setIsSpeaking,
    isListening,
    setIsListening,
  } = useInterviewStore();

  const [phase, setPhase] = useState<
    "loading" | "speaking" | "listening" | "thinking" | "done"
  >("loading");
  const [transcript, setTranscript] = useState("");
  const [evaluations, setEvaluations] = useState<Record<string, unknown>[]>([]);
  const answerStartRef = useRef<number>(Date.now());
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Timer state
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  const {
    videoRef,
    isActive,
    isMuted,
    isCameraOff,
    startWebcam,
    toggleMute,
    toggleCamera,
  } = useWebcam();

  const { speak, cancelSpeech, startListening, stopListening } =
    useWebSpeech({
      onInterimResult: (text) => setCaptions(text),
      onFinalResult: (text) => setTranscript((prev) => prev + " " + text),
    });

  // 1. Session Timer
  useEffect(() => {
    if (phase === "loading") return;
    const interval = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const formatTimer = () => {
    const mins = Math.floor(secondsElapsed / 60);
    const secs = secondsElapsed % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // 2. Load session on mount
  useEffect(() => {
    async function loadSession() {
      const res = await fetch(`/api/sessions/${sessionId}`);
      const data = await res.json();
      if (data.session) {
        setSession(data.session);
        setPhase("speaking");
      }
    }
    loadSession();
    startWebcam();
  }, [sessionId]); // eslint-disable-line

  // 3. When question changes, speak it
  useEffect(() => {
    if (!currentQuestion || phase !== "speaking") return;
    setIsSpeaking(true);
    speak(currentQuestion.question, () => {
      setIsSpeaking(false);
      setPhase("listening");
      setTranscript("");
      setCaptions("");
      answerStartRef.current = Date.now();
      startListening();
    });
  }, [currentQuestion, phase]); // eslint-disable-line

  // Auto-scroll transcript container
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript, captions]);

  // 4. Submit answer
  const handleSubmitAnswer = async () => {
    stopListening();
    setPhase("thinking");
    const durationSecs = Math.round(
      (Date.now() - answerStartRef.current) / 1000,
    );
    const finalText = transcript.trim();

    addAnswer({
      questionId: currentQuestion!._id,
      question: currentQuestion!.question,
      transcript: finalText,
      durationSecs,
      recordedAt: new Date().toISOString(),
    });

    // Evaluate via API
    const evalRes = await fetch("/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: currentQuestion!._id,
        transcript: finalText,
        sessionId,
      }),
    });
    const evalData = await evalRes.json();
    if (evalData.evaluation)
      setEvaluations((prev) => [...prev, evalData.evaluation]);

    // Check if last question
    const isLast = currentQuestionIndex >= (session?.questions.length ?? 0) - 1;
    if (isLast) {
      await fetch(`/api/sessions/${sessionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "completed" }),
      });
      router.push(
        `/results/${sessionId}?evals=${encodeURIComponent(JSON.stringify(evaluations))}`,
      );
    } else {
      nextQuestion();
      setPhase("speaking");
    }
  };

  const handleEndEarly = async () => {
    cancelSpeech();
    stopListening();
    await fetch(`/api/sessions/${sessionId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "completed" }),
    });
    router.push(`/dashboard`);
  };

  const totalQuestions = session?.questions.length ?? 0;
  const progress = totalQuestions
    ? ((currentQuestionIndex) / totalQuestions) * 100
    : 0;

  // Render loading state
  if (phase === "loading") {
    return (
      <div className="flex-grow flex flex-col items-center justify-center bg-background dark:bg-surface-900 text-on-surface">
        <Spinner size="lg" />
        <p className="mt-4 font-semibold text-on-surface-variant dark:text-slate-400">Loading your AI Interview room...</p>
      </div>
    );
  }

  // Extracted skills display
  const sessionSkills = session?.extractedSkills.map(sk => sk.normalizedName).slice(0, 3) || ["Communication", "STAR Framework", "Technical Articulation"];

  return (
    <div className="flex-grow flex flex-col bg-background text-on-background dark:bg-surface-900 transition-colors h-full overflow-hidden">
      
      {/* Session Top Bar */}
      <header className="w-full bg-white/80 dark:bg-surface-800/80 border-b border-outline-variant/20 dark:border-surface-700 backdrop-blur-md shadow-sm">
        <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
          <div className="flex items-center gap-4">
            <span className="text-lg md:text-headline-md font-bold text-primary dark:text-brand-400">AI Interview Simulator</span>
            <div className="h-6 w-[1px] bg-outline-variant/30 dark:bg-surface-700 hidden md:block" />
            <div className="flex items-center gap-2 bg-secondary-container/20 dark:bg-secondary/10 px-3.5 py-1.5 rounded-full border border-secondary-container/20 dark:border-secondary/20">
              <Timer className="w-4 h-4 text-secondary dark:text-secondary-dim animate-pulse" />
              <span className="text-sm font-bold text-secondary dark:text-secondary-fixed-dim tabular-nums">
                {formatTimer()}
              </span>
            </div>
          </div>
          <button 
            onClick={handleEndEarly}
            className="flex items-center gap-2 px-5 py-2.5 bg-error-container text-error hover:bg-error hover:text-white transition-all duration-300 rounded-xl font-semibold text-sm shadow-sm active:scale-95 cursor-pointer"
          >
            <X className="w-4 h-4" />
            Exit Session
          </button>
        </div>
      </header>

      {/* Progress indicators row */}
      <div className="w-full bg-surface-container-low dark:bg-surface-900 px-margin-mobile md:px-margin-desktop py-3 border-b border-outline-variant/10 dark:border-surface-800">
        <div className="max-w-container-max mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-on-surface-variant dark:text-slate-400">
              Session Progress:
            </span>
            <div className="w-32 sm:w-48 h-2 bg-outline-variant/20 dark:bg-surface-700 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-xs font-bold text-primary dark:text-brand-400 font-mono">
              Q{currentQuestionIndex + 1}/{totalQuestions}
            </span>
          </div>

          <Badge 
            variant={phase === "listening" ? "success" : phase === "speaking" ? "brand" : "neutral"}
            dot
            className="py-1 px-3 text-xs"
          >
            {phase === "speaking" ? "Interviewer Speaking" : phase === "listening" ? "Candidate Response" : "AI Vetting answer..."}
          </Badge>
        </div>
      </div>

      {/* Main Grid: Split View */}
      <main className="flex-grow flex flex-col md:flex-row gap-6 p-margin-mobile md:p-gutter max-w-container-max mx-auto w-full overflow-hidden min-h-0">
        
        {/* Left Side: Interviewer View Box */}
        <section className="flex-1 relative bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-outline-variant/10 dark:border-surface-800 flex flex-col group min-h-[260px] md:min-h-0">
          {/* Tag banner */}
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-2.5 bg-black/60 text-white px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider">Interviewer</span>
            </div>
          </div>

          {/* AI Avatar visual */}
          <div className="flex-grow w-full h-full relative">
            <img 
              alt="AI Interviewer Avatar" 
              className="w-full h-full object-cover mix-blend-luminosity opacity-75"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzrvqTSdBn7qo28tX0ircBxEpblnoRP_bmjj2xKJ8aEi-I3xe_JDq_Qo6PsNGqGPti90HiW2xKxnTb2l1hgJe58_WTGN8c17DJf7tE6BjKY9bkW_NhLtu_HWa87fGE90mN83jv9rsvhH2E9n3vYNLs8KI7VTjIhs8OEZ3up7gwDq4E55mjbs4KSav3SiYx6DfMUSMdG84L7sMC2tPtOhHD7sLcF369Zvzor1x-H4XYbGw9UZ2Yw7XDZSLJyGTh4KaoS9QnjBt9290"
            />

            {/* Speaking Wave indicator */}
            <AnimatePresence>
              {isSpeaking && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-primary/20 flex items-end justify-center pb-12"
                >
                  <div className="glass-card bg-white/90 dark:bg-surface-800/90 px-6 py-3 rounded-full flex items-center gap-4 shadow-xl border border-white/30">
                    <div className="speaking-indicator-wave">
                      <div className="wave-bar"></div>
                      <div className="wave-bar"></div>
                      <div className="wave-bar"></div>
                      <div className="wave-bar"></div>
                      <div className="wave-bar"></div>
                    </div>
                    <span className="text-sm font-bold text-primary dark:text-brand-300">Speaking...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Live Question Box Overlay */}
          {currentQuestion && (
            <div className="absolute bottom-4 left-4 right-4 z-10">
              <div className="glass-card bg-black/60 dark:bg-surface-900/80 p-4 rounded-xl border border-white/10 shadow-lg text-white space-y-1">
                <span className="text-[10px] font-bold text-secondary tracking-widest uppercase flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" />
                  Active Vetting Question
                </span>
                <p className="text-sm md:text-base leading-relaxed font-semibold">
                  "{currentQuestion.question}"
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Right Side: Webcam feed and Transcript terminal */}
        <section className="w-full md:w-[400px] flex flex-col gap-6 flex-shrink-0 min-h-[360px] md:min-h-0">
          
          {/* Webcam Card */}
          <div className="relative aspect-video md:h-56 bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-outline-variant/10 dark:border-surface-800 flex items-center justify-center">
            {isCameraOff ? (
              <div className="flex flex-col items-center gap-2 text-slate-500">
                <VideoOff className="w-8 h-8" />
                <span className="text-xs">Camera Feed Disabled</span>
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover scale-x-[-1]"
              />
            )}
            
            {/* Live badge */}
            <div className="absolute top-4 right-4">
              <div className="bg-black/55 backdrop-blur-sm text-white px-2 py-1 rounded text-[9px] font-bold uppercase tracking-widest border border-white/10">
                HD Live
              </div>
            </div>

            {/* In-feed webcam controls overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-3">
              <button 
                onClick={toggleMute}
                className={`h-11 w-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md ${isMuted ? "bg-red-500 text-white" : "bg-white/20 hover:bg-white/35 text-white border border-white/30 backdrop-blur-sm"}`}
              >
                {isMuted ? <MicOff className="w-4.5 h-4.5" /> : <Mic className="w-4.5 h-4.5" />}
              </button>
              <button 
                onClick={toggleCamera}
                className={`h-11 w-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md ${isCameraOff ? "bg-red-500 text-white" : "bg-white/20 hover:bg-white/35 text-white border border-white/30 backdrop-blur-sm"}`}
              >
                {isCameraOff ? <VideoOff className="w-4.5 h-4.5" /> : <Video className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Real-time transcript terminal box */}
          <div className="flex-1 min-h-[180px] md:min-h-0 bg-white dark:bg-surface-850 rounded-2xl shadow-inner border border-outline-variant/20 dark:border-surface-800 flex flex-col overflow-hidden">
            <div className="px-5 py-3 border-b border-outline-variant/15 dark:border-surface-800 flex justify-between items-center bg-surface-container-low dark:bg-surface-900/80">
              <span className="font-bold text-xs text-on-surface-variant dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
                <MessageSquare className="w-3.5 h-3.5 text-primary" />
                Real-Time Transcript
              </span>
              {phase === "listening" && <span className="h-2 w-2 rounded-full bg-secondary animate-pulse"></span>}
            </div>

            {/* Transcript scroll pane */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4 scroll-smooth">
              
              {/* Interviewer Question Log */}
              {currentQuestion && (
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Interviewer</p>
                  <p className="text-sm text-on-surface dark:text-slate-350 leading-relaxed font-medium bg-surface-container-low/50 dark:bg-surface-900/20 p-3 rounded-lg border border-outline-variant/5 dark:border-surface-800">
                    "{currentQuestion.question}"
                  </p>
                </div>
              )}

              {/* User Dynamic Text */}
              {(transcript || captions) && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[10px] font-bold text-outline dark:text-slate-500 uppercase tracking-wider">You</p>
                    {phase === "listening" && (
                      <span className="flex gap-0.5">
                        <span className="h-1 w-1 bg-outline rounded-full animate-bounce"></span>
                        <span className="h-1 w-1 bg-outline rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="h-1 w-1 bg-outline rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-on-surface-variant dark:text-slate-300 leading-relaxed font-mono">
                    {transcript} {captions && <span className="opacity-70 italic">{captions}</span>}
                  </p>
                </div>
              )}

              {/* Vetting status indicator */}
              {phase === "thinking" && (
                <div className="flex items-center gap-2 p-3 bg-primary-container/10 text-primary dark:text-brand-300 rounded-xl border border-primary/15 text-xs font-semibold animate-pulse">
                  <Spinner size="sm" />
                  Analyzing response metrics & skill alignment...
                </div>
              )}

              {/* Anchor scroll marker */}
              <div ref={transcriptEndRef} />
            </div>

            {/* Submit answer bar (Sticky at bottom of transcript box) */}
            {phase === "listening" && (
              <div className="p-4 bg-surface-container-low dark:bg-surface-900/60 border-t border-outline-variant/15 dark:border-surface-800 flex justify-end">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSubmitAnswer}
                  className="font-bold flex items-center gap-1.5 shadow-md shadow-primary/10"
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                >
                  Submit Answer
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Skills Analysis Bar (Subtle Floating footer) */}
      <footer className="w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-6 flex-shrink-0">
        <div className="bg-white/70 dark:bg-surface-800/70 border border-outline-variant/20 dark:border-surface-700/60 rounded-full px-6 py-3.5 flex flex-wrap items-center gap-4 shadow-sm backdrop-blur-md">
          <span className="text-[10px] font-bold text-outline dark:text-slate-500 uppercase tracking-widest whitespace-nowrap">
            Current Skill Focus
          </span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
            {sessionSkills.map((sk, idx) => (
              <span 
                key={sk} 
                className={`px-3.5 py-1 rounded-full font-bold text-[10px] md:text-xs flex items-center gap-1.5 whitespace-nowrap ${idx === 0 ? "bg-secondary-container text-on-secondary-container" : idx === 1 ? "bg-tertiary-fixed text-on-tertiary-fixed-variant" : "bg-primary-container/15 text-primary dark:text-brand-300"}`}
              >
                <Award className="w-3.5 h-3.5" />
                {sk}
              </span>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}
