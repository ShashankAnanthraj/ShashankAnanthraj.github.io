/** Company/client logo, falling back to initials when no image is available. */
export default function LogoBadge({ src, name, size = "w-16 h-16", rounded = "rounded-2xl" }) {
  if (src) {
    return (
      <img src={src} alt={name} className={`${size} ${rounded} flex-shrink-0 bg-white object-contain p-1`} />
    );
  }
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`${size} ${rounded} flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 font-bold text-white`}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
