"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function AuthForm({ register = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    const { error } = register
      ? await authClient.signUp.email(values)
      : await authClient.signIn.email(values);
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success(register ? "Account created" : "Welcome back");
    router.push("/");
    router.refresh();
  }

  const input = "input w-full";
  return (
    <form onSubmit={submit} className="card mx-auto my-12 w-full max-w-md gap-4 border border-base-300 p-8">
      <h1 className="text-3xl font-black">{register ? "Join Bechedaw" : "Log in"}</h1>
      {register && <input name="name" required placeholder="Full name" className={input} />}
      <input name="email" type="email" required placeholder="Email" className={input} />
      <input name="password" type="password" required minLength={6} placeholder="Password" className={input} />
      {register && (
        <>
          <input name="image" type="url" required placeholder="Profile image link" className={input} />
          <select name="accountType" className="select w-full">
            <option value="buy">I want to Buy</option>
            <option value="sell">I want to Sell</option>
          </select>
        </>
      )}
      <button disabled={loading} className="btn btn-primary">
        {loading ? <span className="loading loading-spinner" /> : register ? "Create account" : "Log in"}
      </button>
      <Link href={register ? "/login" : "/register"} className="link text-center text-sm">
        {register ? "Already have an account? Log in" : "New here? Register"}
      </Link>
    </form>
  );
}