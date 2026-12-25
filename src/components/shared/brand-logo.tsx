import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-7 w-[124px]",
  md: "h-8 w-[142px]",
  lg: "h-10 w-[178px]",
} as const;

export function BrandLogo({ size = "md", className }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Movieplug Home"
      className={cn(
        "relative inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D25] rounded-md",
        SIZE_CLASSES[size],
        className
      )}
    >
      <Image
        src="/logo-mark.png"
        alt="Movieplug"
        fill
        sizes="180px"
        priority
        className="object-contain object-left mix-blend-lighten select-none"
      />
    </Link>
  );
}
