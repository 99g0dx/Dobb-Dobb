interface ConfidenceIndicatorProps {
  value: number;
  size?: 'xs' | 'sm' | 'md';
  showLabel?: boolean;
}

export function ConfidenceIndicator({ value, size = 'md', showLabel = true }: ConfidenceIndicatorProps) {
  const getColor = () => {
    if (value >= 0.9) return 'text-green-400 bg-green-400';
    if (value >= 0.7) return 'text-yellow-400 bg-yellow-400';
    return 'text-orange-400 bg-orange-400';
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'xs': return 'w-1 h-1';
      case 'sm': return 'w-1.5 h-1.5';
      case 'md': return 'w-2 h-2';
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'xs': return 'text-xs';
      case 'sm': return 'text-xs';
      case 'md': return 'text-sm';
    }
  };

  const colorClass = getColor();

  return (
    <div className="flex items-center gap-1.5">
      <div className={`${getSizeClasses()} rounded-full ${colorClass.split(' ')[1]}`} />
      {showLabel && (
        <span className={`${getTextSize()} ${colorClass.split(' ')[0]}`}>
          {Math.round(value * 100)}%
        </span>
      )}
    </div>
  );
}
