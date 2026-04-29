export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-10 py-5 bg-white border-b border-gray-200">
      <span className="font-serif text-[1.2rem] tracking-tight text-gray-900">
        Francisco Gonzalez
      </span>
      <ul className="flex gap-8 list-none">
        {(
          [
            { label: "About", href: "#about" },
            { label: "Work", href: "#portfolio" },
            { label: "Contact", href: "#contact" },
          ] as const
        ).map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="text-[0.85rem] font-normal text-gray-500 hover:text-gray-900 uppercase tracking-widest no-underline transition-colors"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
