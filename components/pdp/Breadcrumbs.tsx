import Link from "next/link";

export function Breadcrumbs({ items }: { items: ReadonlyArray<{ name: string; href: string }> }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 font-body text-label-md text-muted-plum">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link
                href={item.href}
                className="inline-flex min-h-11 min-w-11 items-center hover:text-primary-magenta"
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
