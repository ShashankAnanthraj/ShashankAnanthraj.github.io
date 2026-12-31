import { CONTACT } from "../data";

/** Giant outlined name; each letter lights up under the pointer and fades slowly. */
export default function Footer() {
  return (
    <footer className="px-4 pb-10 pt-6 text-center">
      <div aria-hidden="true" className="footer-name">
        {CONTACT.name.split(" ").map((word) => (
          <span key={word} className="footer-word">
            {[...word].map((letter, i) => (
              <span key={i} data-letter={letter} className="footer-letter">{letter}</span>
            ))}
          </span>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        <span className="font-semibold text-white">{CONTACT.name}</span>
        <span aria-hidden="true" className="mx-2">|</span>
        {CONTACT.title}
      </p>
    </footer>
  );
}
