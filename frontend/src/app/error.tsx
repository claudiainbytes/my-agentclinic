"use client";

export default function Error({ error }: { error: Error }) {
  return (
    <section role="alert">
      <h2>Something went wrong</h2>
      <p>{error.message || "The backend could not be reached."}</p>
    </section>
  );
}
