import React from "react";

interface AppLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showLivePulse?: boolean;
}

// Brand icon from logos/job-notifier-logo/svg/icon-charcoal.svg:
// charcoal tile, alabaster bell, ochre notification dot
export const AppLogo: React.FC<AppLogoProps> = ({
  size = "md",
  className = "",
  showLivePulse = false,
}) => {
  const sizeMap = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-20 h-20",
    xl: "w-28 h-28",
  };

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Job Notifier"
        className={`${sizeMap[size]} transition-transform duration-200 hover:scale-105`}
      >
        <rect x="2" y="2" width="96" height="96" rx="25" fill="#1C1917" />
        <path
          d="M50 21C36 21 30 32 30 44V55L23.5 65C22 68 23.5 70 26 70H74C76.5 70 78 68 76.5 65L70 55V44C70 32 64 21 50 21Z"
          fill="#FAF9F7"
        />
        <path d="M40 75H60A10 10 0 0 1 40 75Z" fill="#FAF9F7" />
        <circle cx="70" cy="29" r="13" fill="#1C1917" />
        {showLivePulse && (
          <circle
            cx="70"
            cy="29"
            r="8.5"
            fill="#D97706"
            opacity="0.5"
            className="animate-ping"
            style={{ transformOrigin: "70px 29px" }}
          />
        )}
        <circle cx="70" cy="29" r="8.5" fill="#D97706" />
      </svg>
    </div>
  );
};
