interface AdPlacementProps {
  position: 'top' | 'middle' | 'sidebar' | 'bottom';
  className?: string;
}

export default function AdPlacement({ position, className = '' }: AdPlacementProps) {
  const heights: Record<string, string> = {
    top: 'h-24',
    middle: 'h-64',
    sidebar: 'h-96',
    bottom: 'h-32',
  };

  return (
    <div
      className={`bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg flex items-center justify-center ${heights[position]} ${className}`}
    >
      <div className="text-center text-gray-500 dark:text-gray-400">
        <p className="font-semibold">Ad Placement - {position.charAt(0).toUpperCase() + position.slice(1)}</p>
        <p className="text-sm">728x90 or responsive ad unit</p>
      </div>
    </div>
  );
}
