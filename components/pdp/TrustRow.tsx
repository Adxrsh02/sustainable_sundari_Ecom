import { AutorenewIcon, LocalShippingIcon, PaymentsIcon } from "@/components/icons";

const ITEMS = [
  { Icon: LocalShippingIcon, label: "Free shipping above ₹499" },
  { Icon: PaymentsIcon, label: "COD available" },
  { Icon: AutorenewIcon, label: "7-day returns" },
];

export function TrustRow() {
  return (
    <ul className="grid grid-cols-3 gap-2 border-y border-rose-hairline py-3">
      {ITEMS.map(({ Icon, label }) => (
        <li key={label} className="flex flex-col items-center gap-1.5 text-center">
          <Icon className="size-5 text-primary-magenta" />
          <span className="font-body text-label-md text-ink-black">{label}</span>
        </li>
      ))}
    </ul>
  );
}
