const TEXT =
  "ARTISANAT AFRICAIN · CUIR NATUREL · SUR-MESURE · FAIT MAIN · QUALITÉ PREMIUM · BÉNIN · ";

export default function MarqueeStrip() {
  return (
    <div
      className="bg-ebony gold-border-t gold-border-b overflow-hidden py-4"
      aria-hidden="true"
    >
      <div className="marquee-track flex whitespace-nowrap w-max">
        {/* Duplicated twice so the loop is seamless */}
        <span className="text-gold text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase pr-0">
          {TEXT.repeat(6)}
        </span>
        <span className="text-gold text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase pr-0">
          {TEXT.repeat(6)}
        </span>
      </div>
    </div>
  );
}
