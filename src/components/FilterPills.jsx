/** Row of filter buttons; the active one is announced through aria-pressed. */
export default function FilterPills({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="pill"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
