import { useState } from 'react';
import {
  Compass,
  Flame,
  Mountain,
  Sunrise,
  Trees,
  Waves,
  Wind
} from 'lucide-react';
import { AdventureActivity } from '../types/travel';

interface PlateProps {
  kind: AdventureActivity['plateKind'];
  coordinates: string;
  elevationOrStretch: string;
  location: string;
}

const PLATE_PALETTES: Record<
  AdventureActivity['plateKind'],
  { bg: string; accent: string; line: string; ink: string; badgeBg: string }
> = {
  rafting: { bg: '#0D1E22', accent: '#2DD4BF', line: '#1D444A', ink: '#F0FDFA', badgeBg: '#12292E' },
  bungee: { bg: '#131926', accent: '#60A5FA', line: '#26354E', ink: '#EFF6FF', badgeBg: '#1A2436' },
  paragliding: { bg: '#111A2E', accent: '#38BDF8', line: '#22365E', ink: '#F0F9FF', badgeBg: '#182542' },
  swing: { bg: '#121E1A', accent: '#34D399', line: '#233D34', ink: '#ECFDF5', badgeBg: '#182A24' },
  kayak: { bg: '#0E1F24', accent: '#22D3EE', line: '#1C414A', ink: '#ECFEFF', badgeBg: '#132A30' },
  safari: { bg: '#1B1811', accent: '#FBBF24', line: '#3A3221', ink: '#FFFBEB', badgeBg: '#262117' },
  balloon: { bg: '#211512', accent: '#FF6B4A', line: '#472B23', ink: '#FFF5F2', badgeBg: '#2E1D18' },
  camp: { bg: '#111C17', accent: '#4ADE80', line: '#223B2F', ink: '#F0FDF4', badgeBg: '#17271F' },
  scuba: { bg: '#0F1A29', accent: '#38BDF8', line: '#1F3654', ink: '#F0F9FF', badgeBg: '#152438' },
  aarti: { bg: '#1E1712', accent: '#FB923C', line: '#3F3024', ink: '#FFF7ED', badgeBg: '#2A2018' }
};

function PlateIcon({ kind, color }: { kind: AdventureActivity['plateKind']; color: string }) {
  const props = { size: 26, strokeWidth: 1.75, color };
  switch (kind) {
    case 'rafting':
    case 'kayak':
    case 'scuba':
      return <Waves {...props} />;
    case 'paragliding':
    case 'balloon':
      return <Wind {...props} />;
    case 'safari':
      return <Trees {...props} />;
    case 'camp':
      return <Flame {...props} />;
    case 'aarti':
      return <Sunrise {...props} />;
    case 'bungee':
    case 'swing':
      return <Mountain {...props} />;
    default:
      return <Compass {...props} />;
  }
}

export function AdventureFieldPlate({
  kind,
  coordinates,
  elevationOrStretch,
  location
}: PlateProps) {
  const palette = PLATE_PALETTES[kind];

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-5"
      style={{ backgroundColor: palette.bg, color: palette.ink }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 280"
        className="absolute inset-0 w-full h-full opacity-90 pointer-events-none"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 220 C 70 175, 130 245, 220 190 C 295 145, 345 185, 420 140"
          fill="none"
          stroke={palette.line}
          strokeWidth="1.35"
        />
        <path
          d="M-20 180 C 80 130, 150 205, 240 150 C 315 105, 355 145, 420 95"
          fill="none"
          stroke={palette.line}
          strokeWidth="1.35"
        />
        <path
          d="M-20 140 C 90 95, 165 160, 260 110 C 330 72, 365 105, 420 60"
          fill="none"
          stroke={palette.line}
          strokeWidth="1.1"
          strokeDasharray="4 4"
        />
        <circle cx="322" cy="72" r="38" fill="none" stroke={palette.line} strokeWidth="1.1" />
        <circle cx="322" cy="72" r="19" fill="none" stroke={palette.line} strokeWidth="1.1" />
      </svg>

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div
          className="w-11 h-11 rounded-lg flex items-center justify-center border"
          style={{ backgroundColor: palette.badgeBg, borderColor: palette.line }}
        >
          <PlateIcon kind={kind} color={palette.accent} />
        </div>
        <span className="font-mono text-[11px] tracking-tight opacity-75 text-right tabular-nums">
          {coordinates}
        </span>
      </div>

      <div className="relative z-10 pt-8">
        <p className="text-xs font-medium tracking-wide opacity-80">{location}</p>
        <p className="font-display text-lg font-semibold leading-snug mt-0.5 tracking-wide">
          {elevationOrStretch}
        </p>
      </div>
    </div>
  );
}

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackKind?: AdventureActivity['plateKind'];
  fallbackLocation?: string;
  fallbackMeta?: string;
  fallbackCoords?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackKind = 'rafting',
  fallbackLocation = 'Expedition Route',
  fallbackMeta = 'Curated Field Guide',
  fallbackCoords = '28.6139° N, 77.2090° E'
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <AdventureFieldPlate
        kind={fallbackKind}
        location={fallbackLocation}
        elevationOrStretch={fallbackMeta}
        coordinates={fallbackCoords}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
