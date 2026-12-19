import Image from 'next/image';

type FoodCardProps = {
  name: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
};

export default function FoodCard({ name, category, imageSrc, imageAlt }: FoodCardProps) {
  return (
    <article className="food-card group overflow-hidden rounded-2xl border border-[#e5e9e2] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#d8b16e] hover:shadow-xl hover:shadow-[#19352e]/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eff2ec]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, (max-width: 1279px) 30vw, 16vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
      </div>

      <div className="p-3 sm:p-4">
        <h3 className="text-sm font-bold text-[#19352e] sm:text-base">{name}</h3>

        <p className="mt-2 text-[10px] font-semibold tracking-wide text-[#a27a3e] sm:text-xs">
          {category}
        </p>
      </div>
    </article>
  );
}
