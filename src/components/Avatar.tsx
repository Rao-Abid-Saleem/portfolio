import Image from "next/image";
import { profile } from "@/content";

/** Photo when one is set in content.ts, otherwise the RA monogram. Fills its parent. */
export default function Avatar({ size, className = "" }: { size: number; className?: string }) {
  if (profile.photo) {
    return (
      <Image
        src={profile.photo}
        alt={profile.name}
        width={size}
        height={size}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={`font-display grid h-full w-full place-items-center bg-[var(--panel)] font-bold tracking-tight ${className}`}
      style={{ fontSize: size * 0.38 }}
    >
      <span className="grad-text">RA</span>
    </span>
  );
}
