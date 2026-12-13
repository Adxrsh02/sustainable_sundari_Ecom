import { DropIcon, GiftIcon, SparkleIcon, VerifiedUserIcon } from "@/components/icons";

const FEATURES = [
  { Icon: VerifiedUserIcon, label: "Skin-Safe" },
  { Icon: DropIcon, label: "Anti-Tarnish" },
  { Icon: SparkleIcon, label: "Gold-Tone Finish" },
  { Icon: GiftIcon, label: "Gift-Ready Packing" },
];

export function FeatureBadges() {
  return (
    <ul className="grid grid-cols-4 gap-2" aria-label="Product features">
      {FEATURES.map(({ Icon, label }) => (
        <li key={label} className="flex flex-col items-center gap-2 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full border border-champagne-gold/50 bg-petal-mist text-primary-magenta">
            <Icon size={24} />
          </span>
          <span className="font-body text-label-md text-muted-plum">{label}</span>
        </li>
      ))}
    </ul>
  );
}
