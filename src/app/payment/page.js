import Link from "next/link";

export default async function Payment({ searchParams }) {
  const { status } = await searchParams;
  return (
    <div className="py-24 text-center">
      <h1 className="mb-6 text-3xl font-black capitalize">Payment {status}</h1>
      <Link href="/browse" className="btn btn-primary">Continue shopping</Link>
    </div>
  );
}