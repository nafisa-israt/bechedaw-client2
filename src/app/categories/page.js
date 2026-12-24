"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Categories() {
  const [list, setList] = useState(null);
  useEffect(() => { api("/categories").then(setList).catch(() => setList([])); }, []);
  if (!list) return <span className="loading loading-spinner m-10" />;
  return (
    <section className="py-8">
      <h1 className="mb-6 text-3xl font-black">Categories</h1>
      {!list.length && <p>No categories found.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <Link key={c._id} href={`/browse?category=${c._id}`} className="overflow-hidden rounded-box border border-base-300 hover:shadow-lg">
            <Image src={c.image} alt={c.name} width={640} height={360} className="aspect-video w-full object-cover" />
            <p className="p-4 font-bold">{c.name} ({c.count})</p>
          </Link>
        ))}
      </div>
    </section>
  );
}