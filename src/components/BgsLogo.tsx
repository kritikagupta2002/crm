import React from 'react';

interface BgsLogoProps {
  className?: string;
  compact?: boolean;
  dark?: boolean;
}

export const BgsLogo: React.FC<BgsLogoProps> = ({
  className = '',
  compact = false,
  dark = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="flex h-10 items-center justify-center rounded-full bg-white/95 px-2.5 py-1 shadow-xs">
        <img
          src="/images/bgs-logo.png"
          alt="Bansal Geo Solutions Pvt. Ltd. Logo"
          className="h-full w-auto object-contain"
        />
      </div>

      {!compact && (
        <div className="hidden flex-col leading-none sm:flex">
          <span
            style={{ color: dark ? '#FFFFFF' : '#181B20' }}
            className="font-sans text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase md:text-[12px]"
          >
            BANSAL GEO SOLUTIONS PVT. LTD.
          </span>
        </div>
      )}
    </div>
  );
};
