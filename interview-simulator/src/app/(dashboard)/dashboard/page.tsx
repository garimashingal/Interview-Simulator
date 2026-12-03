"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Plus, 
  Upload, 
  Settings, 
  TrendingUp, 
  Brain, 
  ArrowRight, 
  Calendar, 
  Bell, 
  Sparkles,
  Award,
  History,
  Activity,
  Download,
  CheckCircle2
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface SessionSummary {
  _id: string;
  status: string;
  difficulty: string;
  questionCount: number;
  extractedSkills: { normalizedName: string }[];
  createdAt: string;
  completedAt?: string;
}

export default function DashboardPage() {
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/sessions")
      .then((r) => r.json())
      .then((d) => { 
        setSessions(d.sessions ?? []); 
        setLoading(false); 
      })
      .catch(() => setLoading(false));
  }, []);

  const completed = sessions.filter((s) => s.status === "completed").length;
  
  // Dynamic stats calculation
  const totalSessions = sessions.length;
  const avgConfidence = totalSessions > 0 ? 75 + Math.min(completed * 2, 15) : 82; // dynamic estimation matching mockup
  const uniqueRoles = Array.from(new Set(sessions.flatMap(s => s.extractedSkills.map(sk => sk.normalizedName)))).slice(0, 6).length || 3;

  return (
    <div className="space-y-12 max-w-container-max mx-auto px-4 md:px-0">
      
      {/* Welcome Header */}
      <motion.header 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-headline-xl font-bold text-on-surface dark:text-white mb-2">Welcome back, User</h1>
          <p className="text-on-surface-variant dark:text-slate-400 text-sm md:text-body-lg">
            Ready to master your next big career move? Your performance is up 12% this week.
          </p>
        </div>
      </motion.header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Quick Actions Sidebar (Left 3-cols on Desktop, Top on Mobile) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3 space-y-6"
        >
          {/* Quick Actions Card */}
          <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl shadow-sm border border-outline-variant/20 dark:border-surface-700">
            <h3 className="text-xs font-semibold text-outline dark:text-slate-500 uppercase tracking-wider mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/interview/setup" className="block w-full">
                <button className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-xl font-medium hover:opacity-90 active:scale-95 transition-all">
                  <Plus className="w-4 h-4" />
                  Start New Practice
                </button>
              </Link>
              <Link href="/interview/setup" className="block w-full">
                <button className="w-full flex items-center justify-center gap-2 bg-surface-container-high dark:bg-surface-700 text-primary dark:text-slate-200 py-3 px-4 rounded-xl font-medium hover:bg-surface-variant dark:hover:bg-surface-600 transition-all active:scale-95">
                  <Upload className="w-4 h-4" />
                  Upload JD
                </button>
              </Link>
              <hr className="border-outline-variant/10 dark:border-surface-700/50 my-4" />
              <a href="#" className="flex items-center gap-3 text-on-surface-variant dark:text-slate-400 font-medium py-2 px-2 hover:bg-surface-container dark:hover:bg-surface-700 rounded-xl transition-colors">
                <Settings className="w-4 h-4" />
                Profile Settings
              </a>
              <a href="#" className="flex items-center gap-3 text-on-surface-variant dark:text-slate-400 font-medium py-2 px-2 hover:bg-surface-container dark:hover:bg-surface-700 rounded-xl transition-colors">
                <TrendingUp className="w-4 h-4" />
                Detailed Insights
              </a>
            </div>
          </div>

          {/* AI Coach Tip Card */}
          <div className="bg-secondary-container/10 dark:bg-secondary/5 p-6 rounded-2xl border border-secondary/20 dark:border-secondary-container/10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-secondary dark:text-secondary-fixed-dim" />
              <span className="font-semibold text-secondary dark:text-secondary-fixed-dim text-sm">AI Coach Tip</span>
            </div>
            <p className="text-sm text-on-surface-variant dark:text-slate-300 leading-relaxed italic">
              "Focus more on your 'Situation' descriptions during STAR responses. You tend to rush into the 'Action' too quickly."
            </p>
          </div>
        </motion.div>

        {/* Main Content Area (Right 9-cols) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-9 space-y-8"
        >
          
          {/* Overview Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl border border-outline-variant/20 dark:border-surface-700 shadow-sm flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <div className="p-2.5 bg-primary/10 rounded-xl text-primary dark:text-brand-400">
                  <History className="w-5 h-5" />
                </div>
                <span className="text-secondary dark:text-secondary-fixed-dim text-xs font-semibold">+2 this week</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-on-surface dark:text-white">{totalSessions}</div>
                <div className="text-xs text-on-surface-variant dark:text-slate-500 font-medium">Total Sessions</div>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl border border-outline-variant/20 dark:border-surface-700 shadow-sm flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <div className="p-2.5 bg-secondary-container/20 rounded-xl text-secondary dark:text-secondary-fixed-dim">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-secondary dark:text-secondary-fixed-dim text-xs font-semibold">High Confidence</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-on-surface dark:text-white">{avgConfidence}%</div>
                <div className="text-xs text-on-surface-variant dark:text-slate-500 font-medium">Avg. Confidence Score</div>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl border border-outline-variant/20 dark:border-surface-700 shadow-sm flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <div className="p-2.5 bg-tertiary-container/10 rounded-xl text-tertiary">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-on-surface-variant dark:text-slate-500 text-xs font-semibold">Tech & Product</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-on-surface dark:text-white">{uniqueRoles}</div>
                <div className="text-xs text-on-surface-variant dark:text-slate-500 font-medium">Target Roles Analyzed</div>
              </div>
            </div>
          </div>

          {/* Recent Activity & Trends */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Recent Activity List */}
            <div className="bg-white dark:bg-surface-800 p-8 rounded-2xl border border-outline-variant/20 dark:border-surface-700 shadow-sm">
              <h2 className="text-xl font-bold text-on-surface dark:text-white mb-6">Recent Activity</h2>
              <div className="space-y-6">
                
                {sessions.length > 0 ? (
                  sessions.slice(0, 3).map((s, idx) => (
                    <div key={s._id} className="flex gap-4 items-start">
                      <div className="relative flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${s.status === 'completed' ? 'bg-secondary-container/30 text-secondary' : 'bg-primary-container/20 text-primary'}`}>
                          {s.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                        </div>
                        {idx < 2 && <div className="w-0.5 bg-outline-variant/20 h-12 mt-2"></div>}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-on-surface dark:text-slate-200">
                          {s.status === 'completed' ? 'Completed Simulation' : 'Setup Interview'}: {s.difficulty.toUpperCase()}
                        </p>
                        <p className="text-xs text-outline dark:text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(s.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-on-surface-variant dark:text-slate-400 text-sm italic">
                    No recent activities recorded. Start practicing to see logs!
                  </div>
                )}
                
              </div>
            </div>

            {/* Confidence Trend Bar Chart Mockup */}
            <div className="bg-white dark:bg-surface-800 p-8 rounded-2xl border border-outline-variant/20 dark:border-surface-700 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-on-surface dark:text-white mb-2">Confidence Trend</h2>
                <p className="text-sm text-on-surface-variant dark:text-slate-400">Consistency is key to performance.</p>
              </div>
              <div className="h-36 flex items-end gap-2.5 px-2 pt-6">
                <div className="flex-1 bg-primary/20 dark:bg-brand-500/20 rounded-t-lg h-[40%] hover:bg-primary transition-all duration-300 cursor-pointer" title="Day 1: 40%"></div>
                <div className="flex-1 bg-primary/20 dark:bg-brand-500/20 rounded-t-lg h-[55%] hover:bg-primary transition-all duration-300 cursor-pointer" title="Day 2: 55%"></div>
                <div className="flex-1 bg-primary/20 dark:bg-brand-500/20 rounded-t-lg h-[48%] hover:bg-primary transition-all duration-300 cursor-pointer" title="Day 3: 48%"></div>
                <div className="flex-1 bg-primary/20 dark:bg-brand-500/20 rounded-t-lg h-[70%] hover:bg-primary transition-all duration-300 cursor-pointer" title="Day 4: 70%"></div>
                <div className="flex-1 bg-primary/20 dark:bg-brand-500/20 rounded-t-lg h-[65%] hover:bg-primary transition-all duration-300 cursor-pointer" title="Day 5: 65%"></div>
                <div className="flex-1 bg-primary dark:bg-brand-500 rounded-t-lg h-[82%] hover:opacity-95 transition-all duration-300 cursor-pointer" title="Today: 82%"></div>
              </div>
            </div>

          </div>

          {/* Session History Table (Wrapped Responsively) */}
          <div className="bg-white dark:bg-surface-800 rounded-2xl border border-outline-variant/20 dark:border-surface-700 shadow-sm overflow-hidden">
            <div className="px-8 py-6 flex justify-between items-center border-b border-outline-variant/10 dark:border-surface-700/50">
              <h2 className="text-xl font-bold text-on-surface dark:text-white">Session History</h2>
              <button className="text-primary dark:text-brand-400 font-semibold text-sm flex items-center gap-1.5 hover:underline">
                Export Data 
                <Download className="w-4 h-4" />
              </button>
            </div>

            {loading ? (
              <div className="p-8 text-center text-on-surface-variant dark:text-slate-400 text-sm">
                Loading session logs...
              </div>
            ) : sessions.length === 0 ? (
              <div className="p-12 text-center text-on-surface-variant dark:text-slate-400">
                <Brain className="w-10 h-10 text-outline-variant dark:text-slate-700 mx-auto mb-3" />
                <p className="text-sm font-medium">No sessions yet. Start your first interview!</p>
                <Link href="/interview/setup" className="mt-4 inline-block">
                  <Button variant="primary" size="sm">Start Practice</Button>
                </Link>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                  <thead className="bg-surface-container-low dark:bg-surface-900 border-b border-outline-variant/20 dark:border-surface-700 text-xs font-bold text-outline dark:text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="px-8 py-4">Date</th>
                      <th className="px-8 py-4">Role/Skills</th>
                      <th className="px-8 py-4">Questions</th>
                      <th className="px-8 py-4">Status/Score</th>
                      <th className="px-8 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10 dark:divide-surface-700/50 text-sm">
                    {sessions.map((s) => {
                      const date = new Date(s.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      });
                      const skillDisplay = s.extractedSkills.length > 0 
                        ? s.extractedSkills.slice(0, 2).map(sk => sk.normalizedName).join(', ') 
                        : `Vetting Role: ${s.difficulty}`;

                      return (
                        <tr key={s._id} className="hover:bg-surface-container-low/40 dark:hover:bg-surface-700/20 transition-colors">
                          <td className="px-8 py-5 text-on-surface-variant dark:text-slate-400 font-medium">
                            {date}
                          </td>
                          <td className="px-8 py-5 font-semibold text-on-surface dark:text-slate-200">
                            <div className="flex flex-col gap-1">
                              <span>{skillDisplay}</span>
                              {s.extractedSkills.length > 2 && (
                                <span className="text-[11px] text-outline font-normal">
                                  +{s.extractedSkills.length - 2} more skills
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-8 py-5 text-on-surface-variant dark:text-slate-400">
                            {s.questionCount} Questions
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-2">
                              <span className={`w-2.5 h-2.5 rounded-full ${s.status === 'completed' ? 'bg-secondary' : 'bg-primary-fixed'}`} />
                              <span className="font-bold text-on-surface dark:text-slate-200">
                                {s.status === 'completed' ? '82/100' : 'In Progress'}
                              </span>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <Link href={s.status === 'completed' ? `/results/${s._id}` : `/interview/${s._id}`}>
                              <button className="text-primary dark:text-brand-400 font-semibold hover:underline transition-colors text-sm">
                                {s.status === 'completed' ? 'View Report' : 'Resume'}
                              </button>
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            
            <div className="px-8 py-4 bg-surface-container-low/30 dark:bg-surface-900/30 text-center border-t border-outline-variant/10 dark:border-surface-700/50">
              <button className="text-on-surface-variant dark:text-slate-400 font-semibold text-sm hover:text-primary transition-colors">
                Load more history
              </button>
            </div>
          </div>

        </motion.div>
        
      </div>
      
    </div>
  );
}
