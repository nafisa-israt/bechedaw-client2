"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { api } from "@/lib/api";
import BuyBox from "@/components/BuyBox";

export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api(`/listings/${id}`).then(setItem).catch((e) => setError(e.message)); }, [id]);
  if (error) return <p className="alert alert-error my-8">{error}</p>;
  if (!item) return <div className="skeleton my-8 h-96" />;
  return (
    <section className="grid gap-8 py-8 md:grid-cols-2">
      <Image src={item.images[0]} alt={item.title} width={800} height={600} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/3 w-full rounded-box object-cover" />
      <div className="space-y-3">
        <span className="badge badge-secondary">{item.condition}</span>
        <h1 className="text-3xl font-black">{item.title}</h1>
        <p className="text-3xl font-black text-primary">৳{item.price.toLocaleString()}</p>
        <p>{item.description}</p>
        <p>{item.category?.name} · 📍 {item.location} · {item.views} views</p>
        <p>Seller:
            {item.status !== "sold" && <BuyBox listingId={item._id} />}
             <b>{item.seller?.businessName || item.seller?.name}</b></p>
      </div>
    </section>
  );
}