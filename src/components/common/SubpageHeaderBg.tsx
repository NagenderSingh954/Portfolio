export function SubpageHeaderBg() {
  return (
    <div
      className="
        absolute inset-0 w-full
        h-[350px] sm:h-[400px] md:h-[500px]
        overflow-hidden
        bg-neutral-950/80 dark:bg-neutral-100/60
        [mask-image:linear-gradient(to_top,black_75%,transparent_100%)]
        [-webkit-mask-image:linear-gradient(to_top,black_75%,transparent_100%)]
        pointer-events-none
      "
    >
      <img
        alt="masked background"
        src="/images/subpage-bg.webp"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-overlay select-none"
      />
    </div>
  );
}
