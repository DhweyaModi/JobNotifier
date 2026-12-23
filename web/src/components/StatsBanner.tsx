"use client";

import React from "react";
import { Job } from "@/lib/types";

interface StatsBannerProps {
  jobs: Job[];
  trackedCount: number;
  selectedCountries?: string[];
  onSelectCountry?: (country: string) => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({
  jobs,
  trackedCount,
  selectedCountries = [],
  onSelectCountry,
}) => {
  const canadaCount = jobs.filter((j) => j.country === "canada").length;
  const usaCount = jobs.filter((j) => j.country === "usa").length;
  const bothCount = jobs.filter((j) => j.country === "both").length;

  const isAllSelected = selectedCountries.length === 0;
  const isCanadaSelected = selectedCountries.includes("canada");
  const isUsaSelected = selectedCountries.includes("usa");
  const isBothSelected = selectedCountries.includes("both");

  const handleCardClick = (country: string) => {
    if (!onSelectCountry) return;
    onSelectCountry(country);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
      {/* 1. All Jobs */}
      <button
        onClick={() => handleCardClick("all")}
        className={`glass-panel glass-panel-hover p-6 rounded-2xl text-left transition-all cursor-pointer relative ${
          isAllSelected
            ? "border-2 border-primary/60 ring-2 ring-primary/10 bg-primary-tint"
            : "border border-line hover:border-line-strong"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono font-semibold text-muted uppercase tracking-wider">
            ALL JOBS
          </span>
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold transition ${
              isAllSelected
                ? "bg-apricot-tint text-primary-deep shadow-sm"
                : "text-muted bg-surface"
            }`}
          >
            {isAllSelected ? "ACTIVE" : "FILTER"}
          </span>
        </div>
        <div className="flex items-center gap-2.5 my-1">
          <h3 className="font-display text-5xl font-bold text-ink tracking-tight">
            {jobs.length}
          </h3>
          <span className="w-2.5 h-2.5 rounded-full bg-ochre animate-yellow-pulse" title="Live updating" />
        </div>
        <p className="text-sm text-muted mt-2 font-body">
          Real-time opportunities feed
        </p>
      </button>

      {/* 2. Canada Channel (Amber Accent) */}
      <button
        onClick={() => handleCardClick("canada")}
        className={`glass-panel glass-panel-hover p-6 rounded-2xl text-left transition-all cursor-pointer relative ${
          isCanadaSelected
            ? "border-2 border-apricot ring-2 ring-apricot/40 bg-primary-tint"
            : "border border-line hover:border-line-strong"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono font-semibold text-muted uppercase tracking-wider">
            CANADA CHANNEL
          </span>
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold transition ${
              isCanadaSelected
                ? "bg-ochre text-ink shadow-sm"
                : "text-muted bg-surface"
            }`}
          >
            {isCanadaSelected ? "ACTIVE" : "FILTER"}
          </span>
        </div>
        <div className="flex items-center gap-2.5 my-1">
          <h3 className="font-display text-5xl font-bold text-ink tracking-tight">
            {canadaCount}
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-apricot-tint text-apricot-text border border-apricot/70">
            Strict Filter
          </span>
        </div>
        <p className="text-sm text-muted mt-2 font-body">
          Toronto, BC, Waterloo & CA Remote
        </p>
      </button>

      {/* 3. USA Channel (Cyan Accent) */}
      <button
        onClick={() => handleCardClick("usa")}
        className={`glass-panel glass-panel-hover p-6 rounded-2xl text-left transition-all cursor-pointer relative ${
          isUsaSelected
            ? "border-2 border-primary/60 ring-2 ring-primary/10 bg-primary-tint"
            : "border border-line hover:border-line-strong"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono font-semibold text-muted uppercase tracking-wider">
            USA CHANNEL
          </span>
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold transition ${
              isUsaSelected
                ? "bg-apricot-tint text-primary-deep shadow-sm"
                : "text-muted bg-surface"
            }`}
          >
            {isUsaSelected ? "ACTIVE" : "FILTER"}
          </span>
        </div>
        <div className="flex items-center gap-2.5 my-1">
          <h3 className="font-display text-5xl font-bold text-ink tracking-tight">
            {usaCount}
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-primary-tint text-primary border border-apricot/70">
            Strict Filter
          </span>
        </div>
        <p className="text-sm text-muted mt-2 font-body">
          SF, NYC, Seattle & US Remote
        </p>
      </button>

      {/* 4. Cross-Border & Tracked */}
      <button
        onClick={() => handleCardClick("both")}
        className={`glass-panel glass-panel-hover p-6 rounded-2xl text-left transition-all cursor-pointer relative ${
          isBothSelected
            ? "border-2 border-primary/60 ring-2 ring-primary/10 bg-primary-tint"
            : "border border-line hover:border-line-strong"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono font-semibold text-muted uppercase tracking-wider">
            CROSS-BORDER & TRACKED
          </span>
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold transition ${
              isBothSelected
                ? "bg-apricot-tint text-primary-deep shadow-sm"
                : "text-muted bg-surface"
            }`}
          >
            {isBothSelected ? "ACTIVE" : "FILTER"}
          </span>
        </div>
        <div className="flex items-center gap-3 my-1">
          <div className="flex items-baseline gap-1.5">
            <h3 className="font-display text-5xl font-bold text-ink tracking-tight">
              {bothCount}
            </h3>
            <span className="text-xs font-mono text-muted">Dual</span>
          </div>
          <div className="h-8 w-px bg-lavender/60" />
          <div className="flex items-baseline gap-1.5">
            <h3 className="font-display text-5xl font-bold text-ink tracking-tight">
              {trackedCount}
            </h3>
            <span className="text-xs font-mono text-muted">Tracked</span>
          </div>
        </div>
        <p className="text-sm text-muted mt-2 font-body">
          Eligible for US & CA applicants
        </p>
      </button>
    </div>
  );
};
