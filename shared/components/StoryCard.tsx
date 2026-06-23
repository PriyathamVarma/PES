import Link from "next/link";

type StoryCardProps = {
  title: string;
  category?: string;
  image: string;
  href: string;
};

export default function StoryCard({ title, category, image, href }: StoryCardProps) {
  return (
    <Link href={href} className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[16/9] overflow-hidden">
        <img src={image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        {category && <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">{category}</p>}
        <h3 className="font-serif text-xl font-bold leading-snug text-stone-950">{title}</h3>
      </div>
    </Link>
  );
}
