"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const links = [["/", "Home"], ["/browse", "Browse Listings"], ["/categories", "Categories"], ["/about", "About Us"], ["/contact", "Contact"]];

export default function Navbar() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const base = `/dashboard/${user?.role}`;
  const items = links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>);
  const logout = async () => { await authClient.signOut(); router.push("/"); };

  return (
    <header className="sticky top-0 z-20 border-b border-base-300 bg-base-100">
      <nav className="navbar mx-auto max-w-6xl gap-2 px-4">
        <div className="dropdown lg:hidden">
          <button className="btn btn-ghost btn-sm" aria-label="Menu">☰</button>
          <ul className="menu dropdown-content w-52 rounded-box bg-base-100 shadow">{items}</ul>
        </div>
        <Link href="/" className="text-xl font-black text-primary">Beche<span className="text-secondary">daw</span>.com</Link>
        <ul className="menu menu-horizontal hidden flex-nowrap lg:flex">{items}</ul>
        <form action="/browse" className="ml-auto hidden md:block">
          <input name="search" placeholder="Search products" className="input input-sm w-44" />
        </form>
        <div className="ml-auto flex gap-2 md:ml-0">
          {isPending ? <span className="loading loading-spinner" /> : user ? (
            <div className="dropdown dropdown-end">
              <button className="avatar h-10 w-10" aria-label="Account">
                <img src={user.image || "/favicon.ico"} alt={user.name} className="rounded-full object-cover" />
              </button>
              <ul className="menu dropdown-content w-48 rounded-box bg-base-100 shadow">
                <li><Link href={base}>Dashboard</Link></li>
                {user.role === "seller" && <li><Link href={`${base}/listings`}>My Listings</Link></li>}
                {user.role !== "admin" && <li><Link href={`${base}/${user.role === "seller" ? "purchases" : "orders"}`}>My Orders</Link></li>}
                <li><Link href={`${base}/profile`}>Profile Settings</Link></li>
                <li><button onClick={logout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}