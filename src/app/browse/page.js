"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import ListingCard from "@/components/ListingCard";

function Browse() {
  const router = useRouter();
  const params = useSearchParams();
  const query = params.toString();
  const [result, setResult] = useState({});
  const [categories, setCategories] = useState([]);
  const loading = result.query !== query;

  useEffect(() => { api("/categories").then(setCategories).catch(() => {}); }, []);
  useEffect(() => {
    api(`/listings?${query}`)
      .then((data) => setResult({ query, data }))
      .catch((e) => setResult({ query, error: e.message }));
  }, [query]);

  function filter(e) {
    e.preventDefault();
    const values = [...new FormData(e.currentTarget)].filter(([, v]) => v);
    router.push(`/browse?${new URLSearchParams(values)}`);
  }
  function go(page) {
    const next = new URLSearchParams(query);
    next.set("page", page);
    router.push(`/browse?${next}`);
  }
  const field = (name, placeholder, type = "text") => (
    <input name={name} type={type} placeholder={placeholder} defaultValue={params.get(name) || ""} className="input w-full" />
  );
  const select = (name, label, options) => (
    <select key={options.length} name={name} defaultValue={params.get(name) || ""} className="select w-full">
      <option value="">{label}</option>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
  const page = Number(params.get("page")) || 1;

  return (
    <section className="py-8">
      <h1 className="mb-6 text-3xl font-black">Browse Listings</h1>
      <form key={query} onSubmit={filter} className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {field("search", "Search")}
        {select("category", "All categories", categories.map((c) => [c._id, c.name]))}
        {select("condition", "Any condition", ["new", "like-new", "used", "refurbished"].map((c) => [c, c]))}
        {field("location", "Location")}
        {field("min", "Min price", "number")}
        {field("max", "Max price", "number")}
        {select("sort", "Newest", [["price_asc", "Price: Low to High"], ["price_desc", "Price: High to Low"], ["popular", "Most popular"]])}
        <button className="btn btn-primary">Apply</button>
      </form>
      {loading ? <div className="text-center"><span className="loading loading-spinner loading-lg" /></div>
        : result.error ? <p className="alert alert-error">{result.error}</p>
        : !result.data.items.length ? <p>No listings found.</p> : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{result.data.items.map((i) => <ListingCard key={i._id} item={i} />)}</div>
            <div className="join mt-8 flex justify-center">
              <button className="join-item btn" disabled={page <= 1} onClick={() => go(page - 1)}>Previous</button>
              <span className="join-item btn">{page} / {result.data.pages}</span>
              <button className="join-item btn" disabled={page >= result.data.pages} onClick={() => go(page + 1)}>Next</button>
            </div>
          </>
        )}
    </section>
  );
}

export default function Page() {
  return <Suspense><Browse /></Suspense>;
}