import Image from "next/image";

/** The EcomNext AI mark: a chat bubble with a parcel, for AI agents that work the courier chats. */
function Mark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0">
      <defs>
        <linearGradient id="en-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A1A" />
          <stop offset="1" stopColor="#F2547D" />
        </linearGradient>
      </defs>
      <path d="M8 4h24a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H17l-7 6v-6H8a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z" fill="url(#en-g)" />
      <path d="M12 15l8-4 8 4v9l-8 4-8-4z" fill="#FFF7EE" />
      <path d="M12 15l8 4 8-4M20 19v9" fill="none" stroke="#F2547D" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="31" cy="9" r="3" fill="#FFD60A" />
    </svg>
  );
}

/** EcomNext AI: the product's own name and mark. */
export function Logo({ onDark = false, compact = false }: { onDark?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={compact ? 30 : 36} />
      <span className={`font-display font-bold tracking-tight ${compact ? "text-[19px]" : "text-[23px]"} ${onDark ? "text-white" : "text-navy"}`}>
        EcomNext <span className={onDark ? "text-brand-yellow" : "text-brand-orange"}>AI</span>
      </span>
    </span>
  );
}

/** Our brands, shown where the platform says who it ships for. */
export const OUR_BRANDS = [
  { slug: "accessher", name: "AccessHer" },
  { slug: "accesshim", name: "AccessHim" },
  { slug: "hilife", name: "Hungama HiLife" },
  { slug: "kasrat", name: "Kasrat" },
  { slug: "luxura", name: "Luxura Sciences" },
  { slug: "bagssy", name: "Bagssy" },
  { slug: "drape-n-don", name: "Drape N Don" },
  { slug: "swarg-homes", name: "Swarg Homes" },
  { slug: "swarg-kitchen", name: "Swarg Kitchen" },
  { slug: "endless-trendz", name: "Endless Trendz" },
  { slug: "baby-babu", name: "Baby Babu" },
  { slug: "d2c-travel", name: "D2C Travel" },
] as const;

export function BrandLogo({ slug, name, className = "h-9" }: { slug: string; name: string; className?: string }) {
  return (
    <Image src={`/brands/${slug}.webp`} alt={name} width={240} height={120} className={`w-auto object-contain ${className}`} />
  );
}
