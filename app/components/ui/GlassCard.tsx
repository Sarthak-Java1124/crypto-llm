import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={`
        bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6
        ${hover ? "transition-all duration-300 hover:bg-white/[0.06] hover:border-peach/20 hover:shadow-[0_0_30px_rgba(255,218,185,0.12)]" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
