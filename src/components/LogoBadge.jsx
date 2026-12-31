/** Company/client logo or initials. Decorative: the name is always written next to it. */
export default function LogoBadge({ src, name, size = "w-16 h-16", rounded = "rounded-2xl" }) {
  if (src) {
    return (
      <img src={src} alt="" loading="lazy" decoding="async" className={`${size} ${rounded} flex-shrink-0 bg-white object-contain p-1`} />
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
      className={`${size} ${rounded} flex items-center justify-center bg-gradient-to-br from-electric to-glint font-display text-ink`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
