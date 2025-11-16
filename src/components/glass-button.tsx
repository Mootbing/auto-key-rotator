"use client";

import React from 'react';
import GlassSurface from './GlassSurface';

interface GlassButtonProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function GlassButton({
  children,
  variant = "default",
  size = "lg",
  className = "",
  onClick,
  href,
}: GlassButtonProps) {
  // Size settings
  const sizeSettings = {
    default: { height: 40, padding: "0 24px" },
    sm: { height: 32, padding: "0 16px" },
    lg: { height: 48, padding: "0 32px" },
  };

  const { height, padding } = sizeSettings[size];

  // Variant settings for glass effect
  const variantSettings = {
    default: {
      brightness: 95,
      opacity: 1,
      blur: 8,
      backgroundOpacity: 0.9,
      className: "text-black font-medium hover:brightness-105 transition-all",
    },
    outline: {
      brightness: 10,
      opacity: 0.3,
      blur: 12,
      backgroundOpacity: 0.1,
      className: "text-white font-medium hover:brightness-125 transition-all border border-white/20",
    },
  };

  const settings = variantSettings[variant];

  const buttonContent = (
    <GlassSurface
      width="100%"
      height={height}
      borderRadius={height / 2}
      brightness={settings.brightness}
      opacity={settings.opacity}
      blur={settings.blur}
      backgroundOpacity={settings.backgroundOpacity}
      saturation={1.2}
      displace={0}
      className={`${settings.className} ${className} cursor-pointer`}
      style={{ padding }}
    >
      <span className="text-center whitespace-nowrap">{children}</span>
    </GlassSurface>
  );

  if (href) {
    return (
      <a href={href} className="inline-block" style={{ textDecoration: 'none' }}>
        {buttonContent}
      </a>
    );
  }

  return (
    <div onClick={onClick} className="inline-block">
      {buttonContent}
    </div>
  );
}

