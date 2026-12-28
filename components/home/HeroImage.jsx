import Image from "next/image";

// The shield opens first, then the gold ring draws itself around it
export default function HeroImage() {
  return (
    <div className="relative mx-auto w-full max-w-[430px] 2xl:max-w-[560px]">
      <Image
        src="/images/hero-shield.webp"
        alt="Security guard with arms crossed outside an event venue"
        width={636}
        height={668}
        sizes="(min-width: 1536px) 560px, (min-width: 1024px) 430px, 90vw"
        quality={75}
        preload
        className="hero-shield h-auto w-full"
      />

      {/* The ring photo shows only where the white line has been drawn */}
      <svg viewBox="0 0 636 668" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <defs>
          <mask id="hero-ring" maskUnits="userSpaceOnUse" x="0" y="0" width="636" height="668">
            <path
              d="M550 314C585 315 613 332 613 353C611 385 560 415 520 434C440 476 350 517 240 549C170 566 110 572 72 569C40 564 20 550 20 534C22 510 45 490 74 474"
              pathLength="1"
              fill="none"
              stroke="#fff"
              strokeWidth="80"
              className="hero-ring-line"
            />
          </mask>
        </defs>
        <image href="/images/hero-ring.webp" width="636" height="668" mask="url(#hero-ring)" />
      </svg>
    </div>
  );
}
