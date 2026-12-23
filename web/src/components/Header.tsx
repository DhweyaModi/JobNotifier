"use client";

import React, { useState } from "react";
import { LayoutDashboard, CheckSquare, RefreshCw, LogOut, LogIn, UserCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { SlackCommunityModal } from "@/components/SlackCommunityModal";
import { AppLogo } from "@/components/AppLogo";

interface HeaderProps {
  activeTab: "home" | "feed" | "tracker";
  setActiveTab: (tab: "home" | "feed" | "tracker") => void;
  totalJobs: number;
  trackedCount: number;
  onRefresh: () => void;
  isRefreshing: boolean;
  authModalOpen?: boolean;
  setAuthModalOpen?: (open: boolean) => void;
  slackModalOpen?: boolean;
  setSlackModalOpen?: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  totalJobs,
  trackedCount,
  onRefresh,
  isRefreshing,
  authModalOpen: externalAuthModalOpen,
  setAuthModalOpen: setExternalAuthModalOpen,
  slackModalOpen: externalSlackModalOpen,
  setSlackModalOpen: setExternalSlackModalOpen,
}) => {
  const { user, guestName, signOut, loading: authLoading } = useAuth();
  const [internalAuthModalOpen, setInternalAuthModalOpen] = useState(false);
  const [internalSlackModalOpen, setInternalSlackModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const authModalOpen = externalAuthModalOpen !== undefined ? externalAuthModalOpen : internalAuthModalOpen;
  const setAuthModalOpen = setExternalAuthModalOpen || setInternalAuthModalOpen;

  const slackModalOpen = externalSlackModalOpen !== undefined ? externalSlackModalOpen : internalSlackModalOpen;
  const setSlackModalOpen = setExternalSlackModalOpen || setInternalSlackModalOpen;

  const userEmail = user?.email || "";
  const userName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    (userEmail ? userEmail.split("@")[0] : guestName || "Guest");
  const userAvatar = user?.user_metadata?.avatar_url || user?.user_metadata?.picture || "";

  return (
    <>
      <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-xl border-b border-line px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveTab("home")}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <AppLogo size="md" showLivePulse={false} />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-heading text-xl font-bold tracking-tight text-ink group-hover:text-primary transition">
                    JobNotifier
                  </h1>
                  <span className="w-2 h-2 rounded-full bg-ochre animate-yellow-pulse" title="Live sync" />
                </div>
                <p className="text-xs font-mono text-muted tracking-wide">
                  Live Tech & AI Internships
                </p>
              </div>
            </button>

            {/* Mobile Sync */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="lg:hidden flex items-center justify-center p-2.5 rounded-full bg-surface border border-line text-primary hover:text-ink transition disabled:opacity-50"
              title="Refresh jobs"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
            </button>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center justify-between lg:justify-end gap-3 sm:gap-4">
            {/* Tabs */}
            <nav className="flex items-center gap-1 bg-lavender/40 p-1.5 rounded-full border border-line backdrop-blur-md">
              <button
                onClick={() => setActiveTab("home")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  activeTab === "home"
                    ? "bg-primary-tint text-ink border border-line"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span>Overview</span>
              </button>

              <button
                onClick={() => setActiveTab("feed")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  activeTab === "feed"
                    ? "bg-primary-tint text-ink border border-line"
                    : "text-muted hover:text-ink"
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-primary" />
                <span>Live Scraper</span>
                {totalJobs > 0 && (
                  <span className="ml-0.5 text-xs font-mono font-bold px-2 py-0.5 bg-primary text-white rounded-full ">
                    {totalJobs}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("tracker")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  activeTab === "tracker"
                    ? "bg-primary-tint text-ink border border-line"
                    : "text-muted hover:text-ink"
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5 text-primary" />
                <span className="hidden sm:inline">Applications</span>
                <span className="sm:hidden">Saved</span>
                {trackedCount > 0 && (
                  <span className="ml-0.5 text-xs font-mono font-bold px-2 py-0.5 bg-primary-tint text-primary border border-primary/40 rounded-full">
                    {trackedCount}
                  </span>
                )}
              </button>
            </nav>

            {/* Join Slack Button (Gold Pill CTA) */}
            <button
              onClick={() => setSlackModalOpen(true)}
              className="btn-gold-pill px-4 sm:px-5 py-2 text-xs sm:text-sm cursor-pointer shrink-0 font-bold"
            >
              Join Slack
            </button>

            {/* Avatar Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3.5 rounded-full bg-surface border border-line hover:border-apricot transition cursor-pointer"
                >
                  {userAvatar ? (
                    <img
                      src={userAvatar}
                      alt={userName}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-apricot-tint border border-apricot/70 flex items-center justify-center text-apricot-text text-xs font-bold font-display">
                      {userName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-sm font-medium text-ink max-w-[110px] truncate hidden sm:inline">
                    {userName}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-surface border border-line rounded-2xl shadow-md p-2 z-50 backdrop-blur-2xl animate-in fade-in duration-150">
                    <div className="px-3 py-2 border-b border-line">
                      <p className="text-xs font-bold text-ink truncate font-display">{userName}</p>
                      <p className="text-xs text-muted truncate font-mono">{userEmail}</p>
                    </div>

                    {/* Sync Option in Blue */}
                    <button
                      onClick={() => {
                        onRefresh();
                        setUserDropdownOpen(false);
                      }}
                      disabled={isRefreshing}
                      className="w-full mt-1 flex items-center gap-2 px-3 py-2 text-xs font-medium text-primary hover:bg-primary-tint rounded-xl transition cursor-pointer font-mono"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
                      <span>Sync Latest Listings</span>
                    </button>

                    <button
                      onClick={() => {
                        signOut();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-blush-text hover:bg-blush-tint rounded-xl transition cursor-pointer font-mono"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : guestName ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-line hover:border-apricot transition cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-apricot-text" />
                  <span className="text-sm font-medium text-ink max-w-[110px] truncate">
                    {guestName}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-surface border border-line rounded-2xl shadow-md p-2 z-50 backdrop-blur-2xl animate-in fade-in duration-150">
                    <div className="px-3 py-2 border-b border-line">
                      <p className="text-xs font-bold text-ink truncate font-display">{guestName}</p>
                      <p className="text-xs text-muted font-mono">Guest Visitor</p>
                    </div>

                    {/* Sync Option in Blue */}
                    <button
                      onClick={() => {
                        onRefresh();
                        setUserDropdownOpen(false);
                      }}
                      disabled={isRefreshing}
                      className="w-full mt-1 flex items-center gap-2 px-3 py-2 text-xs font-medium text-primary hover:bg-primary-tint rounded-xl transition cursor-pointer font-mono"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
                      <span>Sync Latest Listings</span>
                    </button>

                    <button
                      onClick={() => {
                        setAuthModalOpen(true);
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-apricot-text hover:bg-apricot-tint rounded-xl transition cursor-pointer font-mono"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Sign In / Switch</span>
                    </button>
                    <button
                      onClick={() => {
                        signOut();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-blush-text hover:bg-blush-tint rounded-xl transition cursor-pointer font-mono"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Clear Guest</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-line hover:border-apricot text-ink text-sm font-semibold transition cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-apricot-text" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Slack Community Modal */}
      <SlackCommunityModal
        isOpen={slackModalOpen}
        onClose={() => setSlackModalOpen(false)}
      />

      {/* Sign In / Sign Up / Guest Entry Modal */}
      <AuthModal
        isOpen={authModalOpen || (!authLoading && !user && !guestName)}
        onClose={() => setAuthModalOpen(false)}
        isMandatory={!authLoading && !user && !guestName}
      />
    </>
  );
};
