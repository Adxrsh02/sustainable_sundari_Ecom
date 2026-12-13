import { TagIcon } from "@/components/icons";
import { formatINR, PREPAID_DISCOUNT } from "@/lib/pricing";

export function OfferBox() {
  return (
    <div className="flex items-start gap-3 rounded-md border border-dashed border-champagne-gold bg-petal-mist px-4 py-3">
      <span className="mt-0.5 text-primary-magenta">
        <TagIcon size={22} />
      </span>
      <div>
        <p className="font-body text-label-lg text-deep-berry">
          Extra {formatINR(PREPAID_DISCOUNT)} off on prepaid orders
        </p>
        <p className="font-body text-label-md text-muted-plum">
          Applied at checkout when you choose online payment. Demo offer.
        </p>
      </div>
    </div>
  );
}
