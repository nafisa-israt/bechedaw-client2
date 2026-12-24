"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function BuyBox({ listingId }) {
  const [busy, setBusy] = useState(false);
  async function buy(e) {
    e.preventDefault();
    const shippingAddress = new FormData(e.currentTarget).get("address");
    setBusy(true);
    try {
      const { url } = await api("/payments/checkout", { method: "POST", auth: true, body: { listingId, shippingAddress } });
      window.location.assign(url);
    } catch (error) {
      toast.error(error.message);
      setBusy(false);
    }
  }
  return (
    <form onSubmit={buy} className="space-y-2">
      <input name="address" required minLength={5} placeholder="Shipping address" className="input w-full" />
      <button disabled={busy} className="btn btn-secondary w-full">{busy ? "Processing..." : "Buy Now"}</button>
    </form>
  );
}