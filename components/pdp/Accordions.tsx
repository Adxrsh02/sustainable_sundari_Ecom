import type { ReactNode } from "react";
import { PlusIcon } from "@/components/icons";
import type { Product } from "@/lib/types";

/** ["a", "b", "c"] -> "a, b and c" */
const listText = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? "");

function Panel({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-rose-hairline">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-headline text-body-lg text-deep-berry [&::-webkit-details-marker]:hidden">
        <h2>{title}</h2>
        <PlusIcon
          size={18}
          className="shrink-0 transition-transform duration-200 group-open:rotate-45"
        />
      </summary>
      <div className="flex flex-col gap-3 pb-5 font-body text-body-md text-muted-plum">
        {children}
      </div>
    </details>
  );
}

export function Accordions({ product }: { product: Product }) {
  return (
    <div>
      <Panel title="Product Description" open>
        {product.description.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Panel>
      <Panel title="Details">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
          {[...product.details, { label: "Perfect for", value: listText(product.perfectFor) }].map(
            ({ label, value }) => (
              <div key={label} className="contents">
                <dt className="font-medium text-ink-black">{label}</dt>
                <dd>{value}</dd>
              </div>
            ),
          )}
        </dl>
      </Panel>
      <Panel title="Shipping & Delivery">
        <p>Free shipping on orders above ₹499.</p>
        <p>Orders usually arrive in 4-7 days. Cash on Delivery is available across India.</p>
      </Panel>
      <Panel title="Returns & Exchange">
        <p>
          Request a return or exchange within 7 days of delivery. The piece should be unworn and in
          its original packaging.
        </p>
      </Panel>
      <Panel title="Care Instructions">
        <p>Keep your piece dry and away from perfume, lotion and harsh chemicals.</p>
        <p>Wipe gently with a soft cloth after wear and store it on its own in a pouch or box.</p>
      </Panel>
    </div>
  );
}
