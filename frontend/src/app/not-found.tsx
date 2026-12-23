import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h2>Not found</h2>
      <p>We couldn&apos;t find what you were looking for.</p>
      <p>
        <Link href="/">Back to the dashboard</Link>
      </p>
    </section>
  );
}
