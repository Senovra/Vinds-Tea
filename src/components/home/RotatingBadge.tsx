export function RotatingBadge() {
  return (
    <div className="relative h-36 w-36 md:h-44 md:w-44" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_26s_linear_infinite]">
        <defs>
          <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text className="fill-ivory text-[13px] uppercase">
          <textPath href="#badge-circle" textLength="495" lengthAdjust="spacing">
            Tea · Sri Lanka · Wholesale · Export ·
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-3xl text-gold">✦</span>
    </div>
  );
}