import Link from "next/link";
import Image from "next/image";

export default function ListingCard({ item }) {
  return (
    <article className="card h-full overflow-hidden border border-base-300 bg-base-100 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-4/3 w-full">
        <Image src={item.images[0]} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="card-body p-4">
        <div className="flex justify-between text-xs"><span>{item.category?.name}</span><span className="badge badge-secondary badge-sm">{item.condition}</span></div>
        <h3 className="line-clamp-1 font-bold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-70">{item.description}</p>
        <p className="text-xl font-black text-primary">৳{item.price.toLocaleString()}</p>
        <p className="text-sm">📍 {item.location}</p>
        <Link href={`/listings/${item._id}`} className="btn btn-primary btn-sm">View Details</Link>
      </div>
    </article>
  );
}