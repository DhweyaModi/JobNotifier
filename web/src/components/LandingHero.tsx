"use client";

import React from "react";
import { Job } from "@/lib/types";
import {
  Zap,
  ArrowRight,
  ExternalLink,
  Users,
  Clock,
  MapPin,
  Sparkles,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import { AppLogo } from "@/components/AppLogo";

interface LandingHeroProps {
  jobs: Job[];
  userCount: number;
  onExploreFeed: () => void;
  onOpenSlack: () => void;
  onOpenAuth: () => void;
  onToggleBookmark: (jobId: string) => void;
  bookmarks: Record<string, boolean>;
  user: any;
  guestName: string | null;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  jobs,
  userCount,
  onExploreFeed,
  onOpenSlack,
  onOpenAuth,
  onToggleBookmark,
  bookmarks,
  user,
  guestName,
}) => {
  const canadaCount = jobs.filter((j) => j.country === "canada" || j.country === "both").length;
  const usaCount = jobs.filter((j) => j.country === "usa" || j.country === "both").length;

  const previewJobs = jobs.slice(0, 6);

  return (
    <div className="relative space-y-20 py-6 md:py-12">
      {/* 1. CENTERED HERO SECTION */}
      <section className="relative overflow-hidden rounded-[32px] pt-6 pb-12">
        {/* Layer 2: Tactile Noise Overlay */}
        <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />

        {/* Layer 4: Precision Grid Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

        {/* Layer 3: Linear Multi-Layer Animated Ambient Light Blobs */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-rose/70 rounded-full blur-[150px] pointer-events-none animate-blob-float" />
        <div className="absolute top-32 -left-20 w-[600px] h-[600px] bg-rose/60 rounded-full blur-[130px] pointer-events-none animate-blob-float-reverse" />
        <div className="absolute top-24 -right-10 w-[500px] h-[500px] bg-apricot/25 rounded-full blur-[110px] pointer-events-none animate-blob-float" />
        <div className="absolute -bottom-20 left-1/3 w-[700px] h-[350px] bg-ochre/[0.06] rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center space-y-8 px-4">
          {/* Centered Brand Icon Centerpiece */}
          <div className="relative flex items-center justify-center pt-2">
            {/* Ambient Orbital Rings */}
            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-dashed border-primary/30 animate-spin-slow absolute pointer-events-none" />
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-apricot/50 animate-spin-reverse absolute pointer-events-none" />

            <div className="relative z-10 animate-float p-5 sm:p-6 rounded-3xl bg-lavender/40 border border-line backdrop-blur-xl">
              <AppLogo size="xl" showLivePulse={true} />
            </div>
          </div>

          {/* Centered Title: JobNotifier */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-primary/40 shadow-sm text-xs font-mono font-semibold text-apricot-text">
              <span className="w-2 h-2 rounded-full bg-ochre animate-yellow-pulse" />
              <span>Live Tech & AI Internship Radar</span>
            </div>

            <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-ink leading-none">
              <span className="bg-gradient-to-b from-ink via-ink to-ink-soft bg-clip-text text-transparent">Job</span>
              <span className="text-primary">Notifier</span>
            </h1>
          </div>

          {/* The Explanation */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted font-body max-w-3xl mx-auto leading-relaxed">
            A simple, real-time companion for discovering and tracking tech and AI internship opportunities across Canada and the United States. Catch early job drops, organize your applications, and stay ahead without the stress or clutter.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onExploreFeed}
              className="btn-gold-pill px-8 py-4 text-base font-bold flex items-center gap-2.5 cursor-pointer shadow-sm"
            >
              <Zap className="w-5 h-5 fill-current" />
              <span>Explore Live Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenSlack}
              className="px-6 py-4 rounded-full bg-surface hover:bg-lavender/60 text-ink font-semibold text-base border border-line hover:border-primary/50 transition cursor-pointer flex items-center gap-2 backdrop-blur-md"
            >
              <span>Join Slack Community</span>
              <span className="text-xs font-mono bg-primary-tint text-primary-deep px-2 py-0.5 rounded-full border border-primary/40">
                Free
              </span>
            </button>

            {!user && !guestName && (
              <button
                onClick={onOpenAuth}
                className="btn-linear-primary px-6 py-4 text-base font-bold flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Users className="w-4 h-4" />
                <span>Sign In / Guest Entry</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW METRICS */}
      <section className="relative max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Stat Card 1: Canada Postings */}
          <div className="glass-panel rounded-2xl p-6 space-y-2 shadow-sm hover:border-apricot transition">
            <div className="flex items-center justify-between text-xs font-mono text-muted">
              <span>CANADA OPPORTUNITIES</span>
              <span className="text-lg">🇨🇦</span>
            </div>
            <div className="font-heading text-4xl font-bold text-ink tracking-tight">
              {canadaCount > 0 ? canadaCount : "120+"}
            </div>
            <p className="text-xs text-muted font-body">
              Verified roles across Toronto, Waterloo, Montreal, Vancouver & CA Remote.
            </p>
          </div>

          {/* Stat Card 2: USA Postings */}
          <div className="glass-panel rounded-2xl p-6 space-y-2 shadow-sm hover:border-primary/40 transition">
            <div className="flex items-center justify-between text-xs font-mono text-muted">
              <span>USA OPPORTUNITIES</span>
              <span className="text-lg">🇺🇸</span>
            </div>
            <div className="font-heading text-4xl font-bold text-ink tracking-tight">
              {usaCount > 0 ? usaCount : "350+"}
            </div>
            <p className="text-xs text-muted font-body">
              Verified roles across SF, Seattle, NYC, Austin & US Remote.
            </p>
          </div>

          {/* Stat Card 3: Community & Subscribers */}
          <div className="glass-panel rounded-2xl p-6 space-y-2 shadow-sm hover:border-primary/40 transition">
            <div className="flex items-center justify-between text-xs font-mono text-muted">
              <span>COMMUNITY MEMBERS</span>
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div className="font-heading text-4xl font-bold text-ink tracking-tight">
              {userCount > 0 ? userCount : "2,400+"}
            </div>
            <p className="text-xs text-muted font-body">
              Students and new grads tracking live openings and interview pipelines.
            </p>
          </div>

          {/* Stat Card 4: Effortless Tracking */}
          <div className="glass-panel rounded-2xl p-6 space-y-2 shadow-sm hover:border-apricot transition">
            <div className="flex items-center justify-between text-xs font-mono text-muted">
              <span>APPLICATION TRACKING</span>
              <Clock className="w-4 h-4 text-apricot-text" />
            </div>
            <div className="font-heading text-4xl font-bold text-apricot-text tracking-tight">
              Instant
            </div>
            <p className="text-xs text-muted font-body">
              Bookmark openings and organize your progress in one click.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE PRINCIPLES / PHILOSOPHY */}
      <section className="relative max-w-6xl mx-auto px-4">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-line shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/40 text-primary-deep font-mono text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE JOBNOTIFIER EXPERIENCE</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              A Low-Stress Companion For Your Search
            </h2>

            <p className="text-base sm:text-lg text-muted font-body leading-relaxed">
              JobNotifier surfaces fresh software, AI, data, and engineering opportunities as soon as they open. No bloated feeds, no endless spam—just a straightforward tool built to help you land your next role.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-surface border border-line space-y-2">
                <CheckCircle2 className="w-5 h-5 text-sage-text" />
                <h4 className="font-heading font-bold text-ink text-sm">Zero Spam or Clutter</h4>
                <p className="text-xs text-muted">No marketing emails, no filler posts, no sponsored noise.</p>
              </div>

              <div className="p-4 rounded-2xl bg-surface border border-line space-y-2">
                <CheckCircle2 className="w-5 h-5 text-apricot-text" />
                <h4 className="font-heading font-bold text-ink text-sm">Effortless Complement</h4>
                <p className="text-xs text-muted">Keep your existing routine; use this as your instant alert companion.</p>
              </div>

              <div className="p-4 rounded-2xl bg-surface border border-line space-y-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <h4 className="font-heading font-bold text-ink text-sm">100% Free Access</h4>
                <p className="text-xs text-muted">Built for the community to give everyone equal access to early postings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FRESH LISTINGS PREVIEW SECTION */}
      {previewJobs.length > 0 && (
        <section className="relative max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                Latest Captured Opportunities
              </h2>
              <p className="text-xs font-mono text-muted mt-1">
                A live preview of recent openings ready for application
              </p>
            </div>

            <button
              onClick={onExploreFeed}
              className="px-5 py-2.5 rounded-full btn-linear-primary text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <span>Explore All {jobs.length} Listings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {previewJobs.map((job) => (
              <div
                key={job.id}
                className="glass-panel job-card-halo rounded-2xl p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center text-ink font-heading font-bold text-sm">
                        {job.company.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-sm text-ink line-clamp-1">{job.company}</h4>
                        <span className="text-xs text-muted font-mono">
                          {job.country === "canada" ? "🇨🇦 Canada" : job.country === "usa" ? "🇺🇸 USA" : "🌍 Global"}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onToggleBookmark(job.id)}
                      className={`p-1.5 rounded-full border transition cursor-pointer ${
                        bookmarks[job.id]
                          ? "bg-apricot-tint text-apricot-text border-apricot"
                          : "bg-surface text-muted hover:text-ink border-line"
                      }`}
                      title={bookmarks[job.id] ? "Saved" : "Save job"}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${bookmarks[job.id] ? "fill-ochre" : ""}`} />
                    </button>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-ink mb-2 line-clamp-2 leading-snug">
                    {job.title}
                  </h3>

                  <div className="text-xs text-muted flex items-center gap-1 font-body mb-3">
                    <MapPin className="w-3.5 h-3.5 text-muted shrink-0" />
                    <span className="line-clamp-1">{job.location || "Remote / Unspecified"}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between">
                  <span className="text-[11px] font-mono text-apricot-text">
                    {job.scrapedAt
                      ? new Date(job.scrapedAt).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })
                      : "Recent"}
                  </span>

                  {job.url && job.url !== "#" && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-purple-pill text-xs font-bold px-3 py-1.5 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Apply</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <button
              onClick={onExploreFeed}
              className="btn-gold-pill px-8 py-3.5 text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <span>View Full Dashboard ({jobs.length} Listings)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

