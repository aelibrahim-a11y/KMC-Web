import { Link } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Work", path: "/work" },
  { name: "Contact", path: "/contact" },
];

export default function NotFound() {
  return (
    <div className="bg-paper min-h-[70vh] flex items-center">
      <div className="container-custom py-24">
        <span className="eyebrow mb-8">Error 404</span>
        <h1 className="text-5xl md:text-8xl text-ink mb-8 max-w-4xl">
          This page is not in the <span className="italic-accent">ledger.</span>
        </h1>
        <p className="text-ink-soft text-lg max-w-xl leading-relaxed mb-12">
          The address may have changed or never existed. These pages cover our waterproofing
          consultancy, services and project record.
        </p>
        <nav aria-label="Helpful links" className="flex flex-wrap gap-4">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="px-8 py-4 border border-blue-soft text-xs font-bold uppercase tracking-[0.25em] text-ink hover:border-blue hover:text-blue-ink transition-colors rounded-sm"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
