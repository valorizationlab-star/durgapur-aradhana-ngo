import React from 'react';
import { usePortal } from '../context/PortalContext';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Displays Admin-uploaded custom logo if configured in CMS, otherwise renders
 * the official Durgapur Aradhana Social Welfare Society vector emblem.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 52 }) => {
  const { siteContent } = usePortal();
  const customLogo = siteContent.orgSettings?.customLogoDataUrl;

  if (customLogo) {
    return (
      <img
        src={customLogo}
        alt="Durgapur Aradhana Social Welfare Society Logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`object-contain ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Durgapur Aradhana Social Welfare Society Logo"
    >
      <defs>
        <linearGradient id="dropletGrad" x1="110" y1="12" x2="110" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8CCE6" />
          <stop offset="55%" stopColor="#90B4DC" />
          <stop offset="85%" stopColor="#2B93D1" />
          <stop offset="100%" stopColor="#1474B5" />
        </linearGradient>
        <linearGradient id="arcGrad" x1="110" y1="70" x2="110" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1982C4" />
          <stop offset="65%" stopColor="#58A2D6" />
          <stop offset="100%" stopColor="#AFC9E8" />
        </linearGradient>
        <radialGradient id="archerGlow" cx="50%" cy="55%" r="45%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path
        d="M12 72 C14 148, 58 198, 110 198 C162 198, 206 148, 208 72 C201 138, 158 186, 110 186 C62 186, 19 138, 12 72 Z"
        fill="url(#arcGrad)"
      />
      <path
        d="M27 72 C30 138, 66 184, 110 184 C154 184, 190 138, 193 72 C185 130, 150 172, 110 172 C70 172, 35 130, 27 72 Z"
        fill="url(#arcGrad)"
      />
      <path
        d="M42 74 C46 130, 75 170, 110 170 C145 170, 174 130, 178 74 C170 122, 143 158, 110 158 C77 158, 50 122, 42 74 Z"
        fill="url(#arcGrad)"
      />

      <path
        d="M110 12 C110 12, 162 72, 162 114 C162 144, 139 164, 110 164 C81 164, 58 144, 58 114 C58 72, 110 12, 110 12 Z"
        fill="url(#dropletGrad)"
      />

      <ellipse cx="110" cy="112" rx="34" ry="38" fill="url(#archerGlow)" />

      <path
        d="M72 68 C82 54, 102 54, 110 58 C118 54, 138 54, 148 68"
        stroke="#6B4423"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="103" y="54" width="14" height="6" rx="2" fill="#E88B28" />
      <line x1="110" y1="36" x2="110" y2="90" stroke="#4D8CC4" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="110,28 106,39 114,39" fill="#3B82C4" />
      <line x1="74" y1="67" x2="110" y2="88" stroke="#6B4423" strokeWidth="1" strokeOpacity="0.65" />
      <line x1="146" y1="67" x2="110" y2="88" stroke="#6B4423" strokeWidth="1" strokeOpacity="0.65" />

      <circle cx="110" cy="76" r="7.5" fill="#5A2A14" />
      <path d="M112 84 L117 58" stroke="#5A2A14" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M104 86 L109 92" stroke="#5A2A14" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M101 82 C108 80, 116 82, 119 88 L124 114 C130 120, 136 126, 139 134 C128 138, 117 137, 107 132 L98 139 L78 144 L75 138 L95 123 C96 108, 98 92, 101 82 Z"
        fill="#F26522"
      />
      <path
        d="M106 85 C112 88, 114 98, 110 112 L102 124 L98 104 Z"
        fill="#D64E12"
        opacity="0.45"
      />
    </svg>
  );
};
