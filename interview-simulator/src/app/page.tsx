"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  UploadCloud,
  Mic,
  Activity,
  Globe,
  Mail,
  CheckCircle2,
  Award,
  Zap,
  Smile,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

const steps = [
  {
    icon: UploadCloud,
    title: "Upload JD",
    description:
      "Enter the job description for the role you're targeting. Our AI maps out the core competencies required.",
    bgColor: "bg-primary-fixed dark:bg-primary/20",
    iconColor: "text-primary",
  },
  {
    icon: Mic,
    title: "Practice",
    description:
      "Engage in a voice or text-based interview tailored to that specific role with challenging situational questions.",
    bgColor: "bg-secondary-fixed dark:bg-secondary/20",
    iconColor: "text-on-secondary-fixed dark:text-secondary-fixed-dim",
  },
  {
    icon: Activity,
    title: "Improve",
    description:
      "Receive a detailed performance breakdown, sentiment analysis, and AI-driven tips to refine your delivery.",
    bgColor: "bg-tertiary-fixed dark:bg-tertiary/20",
    iconColor: "text-tertiary",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-on-background dark:bg-surface-900 dark:text-slate-100 transition-colors">
      <Navbar />

      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="hero-gradient pt-16 pb-24 md:pt-24 md:pb-32 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Copy & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-on-surface dark:text-white leading-tight">
                Master Your Next{" "}
                <span className="text-primary dark:text-brand-400">
                  Interview
                </span>{" "}
                with AI.
              </h1>
              <p className="text-lg text-on-surface-variant dark:text-slate-400 max-w-lg leading-relaxed">
                Upload any job description and practice realistic interviews
                with our intelligent simulator. Get real-time feedback to land
                your dream job.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/register">
                  <button className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-container hover:scale-[1.02] active:scale-95 transition-all duration-200">
                    Start Practicing Now
                  </button>
                </Link>
                <Link href="/login">
                  <button className="w-full sm:w-auto px-8 py-4 bg-white/40 dark:bg-surface-800/40 border border-outline-variant/30 dark:border-surface-700 text-on-surface dark:text-slate-200 rounded-xl font-semibold hover:bg-surface-container-low dark:hover:bg-surface-800 transition-all duration-200">
                    View Demo
                  </button>
                </Link>
              </div>

              <div className="flex items-center gap-4 text-on-surface-variant dark:text-slate-400">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-primary-fixed"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-secondary-fixed"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-tertiary-fixed"></div>
                </div>
                <span className="text-sm font-medium">
                  Joined by 10k+ candidates this month
                </span>
              </div>
            </motion.div>

            {/* Right Column: Illustration Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/5 rounded-full blur-3xl"></div>
              <div className="relative glass-card rounded-2xl p-4 shadow-2xl overflow-hidden bg-white/80 dark:bg-surface-800/80">
                <Image
                  alt="AI Interview Dashboard"
                  className="w-full h-auto rounded-lg shadow-inner"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp7nQ2BeVy4qx_VzGOAL2mRQybdUD28YNWQ9YQ0vlrO94d7GC_FtZJ4td_jVXCtKUzzdvAnkb-0sgTDnH90XSMcI3bxr67YUPPMJqOJNLDDfc-0n-tyYbrRPFvNlR7D5WugwgkOZ0iySBCyVBNaaS0WbjZTHBV1zMMsOc_lYutkaqJRnDXQM6ibrI_LFu_WOsY7zyzQ6PPGHO9q7zGR_vR3QG_DNFIUcSvw5MHTElq21SwBrNTX43JjX2eVO3pDiK9XsLG27lW3dk"
                />

                {/* Floating Micro-UI element */}
                <div
                  className="absolute top-1/2 -left-4 bg-white dark:bg-surface-700 p-4 rounded-xl shadow-xl hidden sm:block animate-bounce"
                  style={{ animationDuration: "4s" }}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary dark:text-secondary-fixed-dim" />
                    <span className="text-sm font-semibold text-on-surface dark:text-slate-200">
                      Analyzing Confidence...
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white dark:bg-surface-800/40 transition-colors">
          <div className="max-w-container-max mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-on-surface dark:text-white mb-4">
              How It Works
            </h2>
            <div className="w-20 h-1.5 bg-primary dark:bg-brand-500 mx-auto rounded-full"></div>
          </div>

          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-surface-container-lowest dark:bg-surface-800 border border-outline-variant/20 dark:border-surface-700 hover:border-primary dark:hover:border-brand-500 hover:shadow-md transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 rounded-full ${step.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <step.icon className={`w-7 h-7 ${step.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-on-surface dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface-container-low dark:bg-surface-900/50 transition-colors">
          <div className="max-w-container-max mx-auto">
            <div className="mb-16 text-center md:text-left">
              <h2 className="text-3xl font-bold text-on-surface dark:text-white">
                Powerful AI Capabilities
              </h2>
              <p className="text-on-surface-variant dark:text-slate-400 mt-2">
                Precision-engineered for professional success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Large Feature 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-8 min-h-[320px] relative overflow-hidden rounded-3xl bg-white dark:bg-surface-800 shadow-sm flex flex-col justify-end p-8 border border-outline-variant/10 dark:border-surface-700"
              >
                <div className="absolute inset-0 z-0">
                  <Image
                    alt="AI Questions Pattern"
                    className="w-full h-full object-cover opacity-10 dark:opacity-5 mix-blend-overlay"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNo1MXo9qHTLH-qPEIK6Uu0NTY0o9JlhFHkQA1CHlRAsJnmC_OnKYmagS0GMsuT8hfbMZ0M_8U7y8Ga3HrKpTfOYze587xQx6hI4CA2-I0_17tQ3gaoBWZbrUIrfpt7O-FrvldcTnPbbwadHLPR6REPaofLmefrBGKD1IOBDJmrfScY62tpVhFsXJN6HyL-m3Rd8Hq1Ka0Ntq_yD9PYX7io4G2IfsmdMD0yAz2ZlVA1trPYXKNVz1lbiVcXaMTY3Uo9BiPHqmVEMY"
                  />
                </div>
                <div className="relative z-10 space-y-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary dark:text-brand-300 rounded-full text-xs font-semibold inline-block">
                    Adaptive Logic
                  </span>
                  <h3 className="text-2xl font-bold text-on-surface dark:text-white">
                    Realistic Questions
                  </h3>
                  <p className="text-on-surface-variant dark:text-slate-400 text-sm max-w-lg">
                    Our AI doesn&apos;t just read from a list. It asks follow-up
                    questions based on your previous answers, just like a real
                    hiring manager would at a top-tier tech firm.
                  </p>
                </div>
              </motion.div>

              {/* Small Feature 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-4 min-h-[320px] rounded-3xl bg-primary text-white p-8 flex flex-col justify-between shadow-xl"
              >
                <Zap className="w-10 h-10 text-white" />
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    Industry-Specific AI
                  </h3>
                  <p className="text-primary-container dark:text-brand-100 text-sm opacity-90 leading-relaxed">
                    Custom models for Tech, Finance, Healthcare, and Creative
                    industries.
                  </p>
                </div>
              </motion.div>

              {/* Small Feature 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-4 min-h-[320px] rounded-3xl bg-secondary-container dark:bg-surface-800 p-8 flex flex-col justify-between border border-secondary/20 dark:border-surface-700 shadow-sm"
              >
                <Award className="w-10 h-10 text-secondary dark:text-secondary-fixed-dim" />
                <div>
                  <h3 className="text-xl font-bold text-on-secondary-container dark:text-white mb-2">
                    Confidence Score
                  </h3>
                  <p className="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed opacity-95">
                    Track your progress over time with our multi-metric scoring
                    system that measures pacing and clarity.
                  </p>
                </div>
              </motion.div>

              {/* Medium Feature */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-8 rounded-3xl bg-white dark:bg-surface-800 p-8 flex flex-col sm:flex-row items-center gap-6 border border-outline-variant/10 dark:border-surface-700 shadow-sm"
              >
                <div className="w-20 h-20 rounded-2xl bg-surface-container-high dark:bg-surface-700 flex-shrink-0 flex items-center justify-center">
                  <Smile className="w-10 h-10 text-primary dark:text-brand-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-on-surface dark:text-white">
                    Real-time Feedback
                  </h3>
                  <p className="text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed">
                    Don&apos;t wait until the end. Get subtle visual cues during
                    your practice sessions to help you adjust your tone and body
                    language on the fly.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop text-center bg-white dark:bg-surface-900 transition-colors">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-on-surface dark:text-white">
              Ready to land your dream job?
            </h2>
            <p className="text-on-surface-variant dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Join thousands of successful candidates who used our simulator to
              overcome interview anxiety and ace their meetings.
            </p>
            <div className="pt-4">
              <Link href="/register">
                <button className="px-10 py-5 bg-primary text-white font-semibold rounded-2xl hover:scale-105 transition-transform shadow-xl shadow-primary/30">
                  Get Started for Free
                </button>
              </Link>
              <p className="mt-4 text-xs text-outline dark:text-slate-500">
                No credit card required. Free tier available.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-surface-container-low dark:bg-surface-800 border-t border-outline-variant/10 dark:border-surface-700/50">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <span className="text-lg font-bold text-primary dark:text-brand-400">
              AI Interview Simulator
            </span>
            <p className="text-on-surface-variant dark:text-slate-500 text-xs">
              © 2026 AI Interview Simulator. Precision in practice.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-on-surface-variant dark:text-slate-400">
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Contact Support
            </a>
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Careers
            </a>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-surface-variant dark:bg-surface-700 flex items-center justify-center text-primary dark:text-slate-300 cursor-pointer hover:bg-primary hover:text-white dark:hover:bg-brand-500 transition-all">
              <Globe className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-full bg-surface-variant dark:bg-surface-700 flex items-center justify-center text-primary dark:text-slate-300 cursor-pointer hover:bg-primary hover:text-white dark:hover:bg-brand-500 transition-all">
              <Mail className="w-4 h-4" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
