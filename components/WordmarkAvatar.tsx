import Image from "next/image";
import { cn } from "@/lib/utils";

interface WordmarkAvatarProps {
  size?: number;
  className?: string;
}

export function WordmarkAvatar({
  size = 28,
  className,
}: WordmarkAvatarProps) {
  return (
    <span
      className={cn(
        "relative inline-block shrink-0 overflow-hidden rounded-full border border-border-strong bg-surface",
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/profile.png"
        alt=""
        width={size}
        height={size}
        priority
        className="h-full w-full object-cover object-top"
      />
    </span>
  );
}
