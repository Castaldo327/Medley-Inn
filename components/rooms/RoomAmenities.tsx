// ════════════════════════════════════════════════════════════════════════════
// ROOM AMENITIES COMPONENT
// Renders the amenities grid, resolving icon names from lucide-react.
// ════════════════════════════════════════════════════════════════════════════

import * as Icons from 'lucide-react';
import type { RoomAmenity } from '@/types';

interface RoomAmenitiesProps {
  amenities: RoomAmenity[];
  columns?: 2 | 3 | 4;
}

type IconName = keyof typeof Icons;

function AmenityIcon({ name }: { name: string }) {
  // Attempt to resolve the icon; fall back to a checkmark if not found
  const Icon = (Icons[name as IconName] ?? Icons.Check) as React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  return <Icon size={16} strokeWidth={1.5} className="text-[var(--color-sage)]" />;
}

export default function RoomAmenities({ amenities, columns = 2 }: RoomAmenitiesProps) {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  }[columns];

  return (
    <div className={`grid ${gridCols} gap-3`}>
      {amenities.map((amenity) => (
        <div
          key={amenity.label}
          className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-parchment)] border border-[var(--color-parchment-dark)]"
        >
          <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(122,140,110,0.1)] flex items-center justify-center">
            <AmenityIcon name={amenity.icon} />
          </div>
          <span className="font-sans text-sm text-[var(--color-bark-light)]">
            {amenity.label}
          </span>
        </div>
      ))}
    </div>
  );
}