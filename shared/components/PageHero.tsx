import Link from "next/link";

type PageHeroProps = {
  title: string;
  description?: string;
  image: string;
  eyebrow?: string;
  cta?: string;
  ctaHref?: string;
  color?: string;
};

export default function PageHero({ title, description, image, eyebrow, cta, ctaHref = "/donate", color = "#0b6f3b" }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-stone-950">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, ${color}e8 0%, ${color}bd 42%, rgba(0,0,0,.2) 100%)`,
        }}
      />
      <div className="relative min-h-[360px] px-5 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="max-w-2xl text-white">
          {eyebrow && <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-white/80">{eyebrow}</p>}
          <h1 className="font-serif text-4xl font-bold leading-tight drop-shadow-sm sm:text-5xl lg:text-6xl">{title}</h1>
          {description && <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">{description}</p>}
          {cta && (
            <Link href={ctaHref} className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 text-sm font-bold shadow-xl transition hover:-translate-y-0.5" style={{ color }}>
              {cta}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
