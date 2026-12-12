import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className ?? ""}`} aria-label="Cognixlab home">
      {/* White and dark versions stacked; the header shows the one that suits the section beneath it. */}
      <span className="logo-swap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/cognixlab-logo-sm.webp" alt="Cognixlab" width={360} height={73} className="logo-light h-[22px] w-auto md:h-[24px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/cognixlab-logo-dark-sm.webp" alt="" width={360} height={72} className="logo-dark h-[22px] w-auto md:h-[24px]" />
      </span>
    </Link>
  );
}
