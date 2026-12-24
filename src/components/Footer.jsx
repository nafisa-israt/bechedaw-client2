import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-primary text-primary-content">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div><h3 className="text-xl font-black">Bechedaw.com</h3><p>A trusted community marketplace for pre-owned goods.</p></div>
        <div className="flex flex-col gap-1">
          <Link href="/browse">Browse</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link><Link href="/terms">Terms</Link>
        </div>
        <div className="flex flex-col gap-1">
          <p>support@bechedaw.com</p><p>Chattogram, Bangladesh</p>
          <a href="https://x.com" target="_blank" rel="noreferrer">𝕏</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
        </div>
        <div>
          <p className="mb-2 font-bold">Newsletter</p>
          <input type="email" placeholder="Your email" className="input input-sm w-full text-base-content" />
          <button className="btn btn-secondary btn-sm mt-2">Subscribe</button>
        </div>
      </div>
      <p className="pb-6 text-center text-sm">© 2026 Bechedaw.com</p>
    </footer>
  );
}