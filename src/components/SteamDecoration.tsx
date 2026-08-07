interface SteamDecorationProps {
  className?: string;
  color?: string;
}

/**
 * Three drifting steam wisps rising above a cup. This is the page's
 * recurring signature element — it reappears (in different sizes and
 * opacities) behind the hero photo and the atmosphere section to tie the
 * brand together without relying on generic numbered badges or gradients.
 */
export default function SteamDecoration({
  className = '',
  color = '#F7F0E4',
}: SteamDecorationProps) {
  return (
    <div
      className={`pointer-events-none flex items-end gap-2 ${className}`}
      aria-hidden="true"
    >
      <span
        className="animate-steam1 block h-16 w-1.5 rounded-full opacity-0"
        style={{ backgroundColor: color, filter: 'blur(3px)' }}
      />
      <span
        className="animate-steam2 block h-20 w-1.5 rounded-full opacity-0"
        style={{ backgroundColor: color, filter: 'blur(3px)' }}
      />
      <span
        className="animate-steam3 block h-16 w-1.5 rounded-full opacity-0"
        style={{ backgroundColor: color, filter: 'blur(3px)' }}
      />
    </div>
  );
}
