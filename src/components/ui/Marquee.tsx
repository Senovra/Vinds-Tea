export function Marquee({ items }: { items: readonly string[] }) {
  const half = [...items, ...items, ...items];
  return (
    <div
      className="overflow-hidden bg-gradient-to-r from-forest via-leaf to-forest py-7 text-ivory"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {half.map((item, i) => (
              <span key={i} className="flex items-center">
                <span className="px-8 font-display text-5xl italic md:text-7xl">{item}</span>
                <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}