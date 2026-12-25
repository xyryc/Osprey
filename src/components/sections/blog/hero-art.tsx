export function HeroArt({ src, alt }: { src: string; alt: string }) {
  return (
    <section data-section="Hero art" className="px-5 pb-10 tab:px-8 tab:pb-12 desk:px-10 desk:pb-16">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="mx-auto h-[312px] w-full max-w-[1200px] rounded-[19px] object-cover desk:h-[520px] desk:rounded-[32px]"
      />
    </section>
  );
}
