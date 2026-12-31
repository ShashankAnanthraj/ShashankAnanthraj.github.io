/** Translucent card. Its border lights up near the pointer (see Spotlight). */
export default function GlassCard({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag className={`glass ${className}`} {...props}>
      <span aria-hidden="true" className="glass-edge">
        <i data-edge-light />
      </span>
      {children}
    </Tag>
  );
}
