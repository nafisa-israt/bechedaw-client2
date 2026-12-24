import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-6xl font-black text-secondary">404</h1>
      <p className="my-4">Page not found.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}