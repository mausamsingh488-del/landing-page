import Header2 from "./Header";
import Footer2 from "./Footer";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--ca-bg)",
        color: "var(--ca-text)",
      }}
    >
      <Header2 />

      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 py-24 ca-hero-grid">
        <span
          className="mb-4 rounded-full border px-3 py-1 font-code text-xs font-semibold uppercase tracking-widest"
          style={{
            borderColor: "var(--ca-border-strong)",
            backgroundColor: "var(--ca-surface)",
            color: "var(--ca-cta)",
          }}
        >
          Error 404
        </span>

        <h1
          className="font-heading text-6xl sm:text-7xl font-bold tracking-tight"
          style={{ color: "var(--ca-text)" }}
        >
          404
        </h1>

        <p
          className="mt-4 font-heading text-xl font-semibold"
          style={{ color: "var(--ca-text-secondary)" }}
        >
          Page Not Found
        </p>

        <p
          className="mt-2 max-w-md text-sm leading-relaxed"
          style={{ color: "var(--ca-text-muted)" }}
        >
          Sorry, we can&apos;t find the page you&apos;re looking for...
        </p>

        <Link to="/" className="ca-btn ca-btn-md ca-btn-primary mt-8">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Go Back Home</span>
        </Link>
      </main>

      <Footer2 />
    </div>
  );
}
