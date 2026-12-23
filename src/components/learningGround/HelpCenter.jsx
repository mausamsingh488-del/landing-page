import { useEffect, useState } from "react";
import { fetchPromotedArticles, searchArticles } from "../../utils/helpApi";
import { Link } from "react-router";
import { Search, Star } from "lucide-react";
import Header2 from "./Header";
import Footer2 from "./Footer";
import { ArenaCard, SectionHeader } from "../ui";

const categories = [
  "Account",
  "Authentication",
  "Problems",
  "Courses",
  "Battle Arena",
  "Explore & Stats",
  "Billing",
  "Technical Issues",
];

export default function HelpCenter() {
  const [promoted, setPromoted] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");
  const [loadingPromoted, setLoadingPromoted] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchPromotedArticles()
      .then((res) => {
        const list = res?.data || res || [];
        setPromoted(list);
      })
      .catch((err) => console.error("Failed to fetch promoted articles:", err))
      .finally(() => setLoadingPromoted(false));
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim()) {
        setIsSearching(true);
        searchArticles(query)
          .then((res) => {
            const list = res?.data || res || [];
            setSearchResults(list);
          })
          .catch((err) => console.error("Search failed:", err))
          .finally(() => setIsSearching(false));
      } else {
        setSearchResults([]);
        setIsSearching(false);
      }
    }, 300);
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--ca-bg)", color: "var(--ca-text)" }}
    >
      <Header2 />

      <main className="flex-grow py-16 ca-hero-grid">
        <div className="ca-container max-w-4xl">
          <SectionHeader
            eyebrow="Support"
            title="Help Center"
            subtitle="Search guides, browse categories, or explore promoted articles."
          />

          {/* Search */}
          <div className="relative max-w-2xl mx-auto mt-8 mb-10">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--ca-text-muted)" }}
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search help articles..."
              aria-label="Search help articles"
              className="w-full rounded-xl border py-3.5 pl-11 pr-24 text-sm outline-none"
              style={{
                backgroundColor: "var(--ca-surface)",
                borderColor: "var(--ca-border-strong)",
                color: "var(--ca-text)",
              }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {isSearching && (
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-code"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Searching...
              </span>
            )}
          </div>

          {query && (
            <ArenaCard interactive={false} className="mb-10 max-w-2xl mx-auto p-6">
              <h2
                className="font-heading text-lg font-bold mb-3 pb-2 border-b"
                style={{ borderColor: "var(--ca-border)", color: "var(--ca-text)" }}
              >
                Search Results ({searchResults.length})
              </h2>
              {searchResults.length === 0 ? (
                <p className="text-sm" style={{ color: "var(--ca-text-muted)" }}>
                  No articles matched your query.
                </p>
              ) : (
                <ul className="space-y-2">
                  {searchResults.map((a) => (
                    <li key={a._id}>
                      <Link
                        to={`/help/${a.slug}`}
                        className="hover:underline font-medium text-sm block py-1"
                        style={{ color: "var(--ca-primary)" }}
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </ArenaCard>
          )}

          {/* Categories */}
          <div className="mb-10 text-center">
            <h2
              className="font-heading text-lg font-bold mb-4"
              style={{ color: "var(--ca-text)" }}
            >
              Categories
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/help/category/${cat}`}
                  className="ca-card ca-card-interactive px-5 py-2.5 text-sm font-medium"
                  style={{ color: "var(--ca-text-secondary)" }}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* Promoted Articles */}
          <ArenaCard interactive={false} className="max-w-2xl mx-auto p-6">
            <h2
              className="font-heading text-lg font-bold mb-3 pb-2 border-b"
              style={{ borderColor: "var(--ca-border)", color: "var(--ca-text)" }}
            >
              Promoted Articles
            </h2>
            {loadingPromoted ? (
              <p className="text-sm py-2" style={{ color: "var(--ca-text-muted)" }}>
                Loading promoted guides...
              </p>
            ) : promoted.length === 0 ? (
              <p className="text-sm py-2" style={{ color: "var(--ca-text-muted)" }}>
                No promoted articles available right now.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {promoted.map((a) => (
                  <li key={a._id}>
                    <Link
                      to={`/help/${a.slug}`}
                      className="inline-flex items-center gap-2 hover:underline font-medium text-sm py-0.5"
                      style={{ color: "var(--ca-primary)" }}
                    >
                      <Star size={14} style={{ color: "var(--ca-cta)" }} aria-hidden="true" />
                      <span>{a.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </ArenaCard>
        </div>
      </main>

      <Footer2 />
    </div>
  );
}
