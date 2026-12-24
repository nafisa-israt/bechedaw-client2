"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";

const steps = [["👤", "Create your account"], ["🔎", "List or browse products"], ["🔒", "Pay securely"], ["⭐", "Receive and review"]];
const benefits = ["Verified Sellers", "Moderated Listings", "Secure Payments", "Community Reviews", "AI Shopping Assistant"];
const problems = [
  ["Unknown sellers", "Admin approves every seller."],
  ["Fake listings", "Each listing is reviewed before going live."],
  ["Hard to search", "Filter by price, category, condition and location."],
  ["Risky payments", "Pay through a verified online gateway."],
];
const faqs = [
  ["How do I sell?", "Register as a seller and wait for admin approval."],
  ["Why is my listing hidden?", "It stays pending until an admin approves it."],
  ["How do I pay?", "Use the secure online checkout."],
  ["When can I review?", "After your order is delivered."],
];
const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-4";
const box = "rounded-box border border-base-300 p-5";

export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api("/listings?featured=true&limit=8"), api("/categories")])
      .then(([listings, categories]) => setData({ items: listings.items, categories }))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <section className="my-6 grid items-center gap-8 rounded-box bg-base-200 p-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-black md:text-6xl">Old for you, <span className="text-secondary">new for someone.</span></h1>
          <p className="my-5">Buy and sell pre-owned goods with verified community members.</p>
          <div className="flex gap-3">
            <Link href="/register" className="btn btn-secondary">Start Selling</Link>
            <Link href="/browse" className="btn btn-outline btn-primary">Explore Listings</Link>
          </div>
        </div>
        <img src="https://loremflickr.com/800/600/market?lock=3" alt="Community market" className="aspect-4/3 rounded-box object-cover" />
      </section>

      <Reveal title="Featured Listings">
        {error ? <p className="alert alert-error">{error}</p> : (
          <div className={grid}>
            {!data ? [1, 2, 3, 4].map((n) => <div key={n} className="skeleton h-80" />)
              : data.items.length ? data.items.map((i) => <ListingCard key={i._id} item={i} />)
              : <p>No featured listings yet.</p>}
          </div>
        )}
      </Reveal>

      <Reveal title="Popular Categories">
        <div className={grid}>
          {data?.categories.slice(0, 4).map((c) => (
            <Link key={c._id} href={`/browse?category=${c._id}`} className={`${box} hover:bg-base-200`}><b>{c.name}</b><p>{c.count} items</p></Link>
          ))}
        </div>
      </Reveal>

      <Reveal title="How Bechedaw Works">
        <div className={grid}>{steps.map(([icon, text], i) => <div key={text} className={box}><p className="text-4xl">{icon}</p><b>{i + 1}. {text}</b></div>)}</div>
      </Reveal>

      <Reveal title="Why Choose Bechedaw.com?">
        <div className="flex flex-wrap gap-3">{benefits.map((b) => <span key={b} className="badge badge-lg badge-primary">✓ {b}</span>)}</div>
      </Reveal>

      <Reveal title="Problems and Solutions">
        <div className={grid}>{problems.map(([p, s]) => <div key={p} className={box}><b className="text-secondary">{p}</b><p>{s}</p></div>)}</div>
      </Reveal>

      <Reveal title="FAQ">
        {faqs.map(([q, a]) => (
          <details key={q} className="collapse-arrow collapse mb-2 border border-base-300"><summary className="collapse-title font-bold">{q}</summary><div className="collapse-content">{a}</div></details>
        ))}
      </Reveal>

      <section className="rounded-box bg-secondary p-10 text-center text-secondary-content">
        <h2 className="mb-4 text-3xl font-black">Something unused at home?</h2>
        <Link href="/register" className="btn btn-neutral">Start Selling</Link>
      </section>
    </>
  );
}