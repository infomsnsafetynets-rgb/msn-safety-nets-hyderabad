import Link from "next/link";

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const trail = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="bg-[#FAFAFA] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <ol className="flex items-center flex-wrap gap-1.5 text-sm text-gray-600">
          {trail.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-gray-400" aria-hidden="true">/</span>}
              {i === trail.length - 1 ? (
                <span className="text-[#8F3822] font-bold">{item.name}</span>
              ) : (
                <Link href={item.href} className="hover:text-[#B5472D] transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
