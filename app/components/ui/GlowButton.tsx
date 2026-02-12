import React from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-peach to-peach-deep text-black font-bold shadow-[0_0_20px_rgba(255,218,185,0.3)] hover:shadow-[0_0_40px_rgba(255,218,185,0.5)] hover:brightness-110",
  outline:
    "bg-transparent border border-white/[0.12] text-white hover:border-peach/40 hover:text-peach-light hover:shadow-[0_0_20px_rgba(255,218,185,0.15)]",
  ghost:
    "bg-transparent text-peach-light hover:text-peach hover:bg-white/[0.03]",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function GlowButton({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  size = "md",
}: GlowButtonProps) {
  const baseStyles = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-all duration-300 cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={baseStyles}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseStyles}>
      {children}
    </button>
  );
}
