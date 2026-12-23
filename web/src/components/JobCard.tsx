"use client";

import React from "react";
import { Job, ApplicationStatus } from "@/lib/types";
import {
  ExternalLink,
  MapPin,
  Clock,
  Bookmark,
} from "lucide-react";

interface JobCardProps {
  job: Job;
  onStatusChange: (jobId: string, status: ApplicationStatus) => void;
  isBookmarked: boolean;
  onToggleBookmark: (jobId: string) => void;
  onSelectCountry?: (country: string) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  onStatusChange,
  isBookmarked,
  onToggleBookmark,
  onSelectCountry,
}) => {
  const formatExactTime = (
    scrapedAt?: string,
    createdAt?: string,
    postedTimestamp?: number
  ) => {
    try {
      const dateStr = scrapedAt || createdAt;
      if (dateStr) {
        const d = new Date(dateStr);
        if (!isNaN(d.getTime())) {
          return d.toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          });
        }
      }
      if (postedTimestamp && postedTimestamp > 0) {
        const d = new Date(postedTimestamp * 1000);
        if (!isNaN(d.getTime())) {
          return d.toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          });
        }
      }
    } catch (e) {}
    return "Recent";
  };

  const getCountryFlag = (country: string) => {
    switch (country) {
      case "canada":
        return "🇨🇦";
      case "usa":
        return "🇺🇸";
      case "both":
        return "🇨🇦/🇺🇸";
      default:
        return "🌍";
    }
  };

  const getStatusColor = (status?: ApplicationStatus) => {
    switch (status) {
      case "APPLIED":
        return "bg-sage-tint text-sage-text border border-sage";
      case "INTERVIEWING":
        return "bg-apricot-tint text-apricot-text border border-apricot/70";
      case "OFFER":
        return "bg-sage-tint text-sage-text border border-sage";
      case "REJECTED":
        return "bg-blush-tint text-blush-text border border-blush";
      case "SAVED":
        return "bg-apricot-tint text-apricot-text border border-apricot/70";
      default:
        return "bg-surface text-muted border border-line";
    }
  };

  const exactScrapedTime = formatExactTime(
    job.scrapedAt,
    job.createdAt,
    job.postedTimestamp
  );

  const HIGH_TECH_COMPANIES = new Set(["google", "microsoft"]);

  const isHighTech =
    job.source === "Google" ||
    job.source === "Microsoft" ||
    HIGH_TECH_COMPANIES.has(job.company.toLowerCase().trim());

  const isNewGrad = Boolean(job.source && /new-?grad/i.test(job.source));

  return (
    <div
      className="glass-panel job-card-halo rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative group"
    >
      <div>
        {/* Card Header: 40px Avatar + Company + Flag + Badges + Bookmark */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-10 h-10 rounded-xl bg-surface border border-line flex items-center justify-center text-ink font-display font-bold text-base shrink-0 shadow-sm">
              {job.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-display text-[15px] font-bold text-ink line-clamp-1">
                  {job.company}
                </h4>
                {/* 16px Flag */}
                <span className="text-base shrink-0" title={`Region: ${job.country}`}>
                  {getCountryFlag(job.country)}
                </span>
                {isNewGrad ? (
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-primary-tint text-primary-deep border border-primary/40 shrink-0 ">
                    🚀 New Grad
                  </span>
                ) : (
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-primary-tint text-primary-deep border border-primary/40 shrink-0">
                    🎓 Intern
                  </span>
                )}
                {isHighTech && (
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-apricot-tint text-apricot-text border border-apricot shrink-0 ">
                    High Tech
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => onToggleBookmark(job.id)}
            className={`p-2 rounded-full transition cursor-pointer border ${
              isBookmarked
                ? "bg-apricot-tint text-apricot-text border-apricot "
                : "bg-surface text-muted hover:text-ink border-line"
            }`}
            title={isBookmarked ? "Remove Bookmark" : "Save Job"}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-ochre" : ""}`} />
          </button>
        </div>

        {/* Space Grotesk Bold Job Title */}
        <h3 className="font-display text-[17px] font-bold text-ink mb-2 leading-snug line-clamp-2">
          {job.title}
        </h3>

        {/* Location & Timestamp with JetBrains Mono */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-sm text-muted flex items-center gap-1.5 line-clamp-1 font-body">
            <MapPin className="w-4 h-4 text-muted shrink-0" />
            <span>{job.location || "Location Not Specified"}</span>
          </span>

          <span
            suppressHydrationWarning
            className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-apricot-text bg-apricot-tint px-2.5 py-0.5 rounded-full border border-apricot/70 shrink-0"
            title={`Scraped: ${job.scrapedAt || job.createdAt || exactScrapedTime}`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span suppressHydrationWarning>{exactScrapedTime}</span>
          </span>
        </div>
      </div>

      {/* Footer Controls: Status Dropdown & Purple Apply CTA */}
      <div className="pt-3.5 border-t border-line flex items-center justify-between gap-3">
        {/* Status Dropdown */}
        <div className="relative">
          <select
            value={job.applicationStatus || "NONE"}
            onChange={(e) =>
              onStatusChange(job.id, e.target.value as ApplicationStatus)
            }
            className={`text-xs font-mono font-semibold px-3 py-1.5 rounded-full appearance-none pr-7 cursor-pointer outline-none transition ${getStatusColor(
              job.applicationStatus
            )}`}
          >
            <option value="NONE" className="bg-surface text-ink-soft">Status: Unsaved</option>
            <option value="SAVED" className="bg-surface text-apricot-text">Status: Saved</option>
            <option value="APPLIED" className="bg-surface text-sage-text">Status: Applied</option>
            <option value="INTERVIEWING" className="bg-surface text-apricot-text">Status: Interviewing</option>
            <option value="OFFER" className="bg-surface text-sage-text">Status: Offer 🎉</option>
            <option value="REJECTED" className="bg-surface text-blush-text">Status: Rejected</option>
          </select>
        </div>

        {/* Purple Pill Apply Link Button */}
        {job.url && job.url !== "#" ? (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-purple-pill inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 cursor-pointer shrink-0"
          >
            <span>Apply</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs text-muted italic px-2 py-1 font-mono">No direct link</span>
        )}
      </div>
    </div>
  );
};
