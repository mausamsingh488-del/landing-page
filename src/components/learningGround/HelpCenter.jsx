import { useEffect, useState } from "react";
import { fetchPromotedArticles, searchArticles } from "../../utils/helpApi";
import { Link } from "react-router";
import Header2 from "./Header";
import Footer2 from "./Footer";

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

  useEffect(() => {
    fetchPromotedArticles().then(setPromoted);
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query) {
        searchArticles(query).then(setSearchResults);
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* =====================================================
          HEADER — NOT BLURRED
          ===================================================== */}
      <div className="relative z-[10000]">
        <Header2 />
      </div>

      {/* =====================================================
          MAIN HELP CENTER AREA
          ===================================================== */}
      <main className="relative flex-1">

        {/* ================= ACTUAL CONTENT ================= */}
        <section className="min-h-screen flex flex-col justify-center px-4 bg-gradient-to-br from-blue-50 via-white to-pink-50">

          <div className="max-w-5xl w-full mx-auto text-center">

            {/* TITLE */}
            <h1 className="text-5xl font-bold mb-6 text-gray-800">
              Help Center
            </h1>

            {/* SEARCH */}
            <input
              type="text"
              placeholder="Search help articles..."
              className="border p-3 w-full mb-6 rounded shadow-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {/* SEARCH RESULTS */}
            {query && searchResults.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                  Search Results
                </h2>

                <ul className="space-y-2">
                  {searchResults.map((a) => (
                    <li key={a._id}>
                      <Link
                        to={`/help/${a.slug}`}
                        className="text-blue-600 hover:underline"
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CATEGORIES */}
            <div className="mb-6">

              <h2 className="text-xl font-semibold mb-2">
                Categories
              </h2>

              <div className="flex flex-wrap gap-3 justify-center">

                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/help/category/${cat}`}
                    className="px-4 py-2 border rounded hover:bg-gray-100"
                  >
                    {cat}
                  </Link>
                ))}

              </div>
            </div>

            {/* PROMOTED ARTICLES */}
            <div>

              <h2 className="text-xl font-semibold mb-2">
                Promoted Articles
              </h2>

              <ul className="space-y-2">
                {promoted.map((a) => (
                  <li key={a._id}>
                    <Link
                      to={`/help/${a.slug}`}
                      className="text-blue-600 hover:underline"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

          </div>

        </section>


        {/* =====================================================
            COMING SOON OVERLAY
            ONLY MAIN CONTENT IS COVERED
            HEADER + FOOTER ARE NOT COVERED
            ===================================================== */}
        <div
          className="
            absolute
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/45
            backdrop-blur-[8px]
          "
        >

          <div className="text-center px-8 max-w-xl">

            {/* BADGE */}
            <div
              className="
                inline-block
                px-5 py-2
                mb-5
                rounded-full
                bg-white/10
                border border-white/25
                text-xs
                font-bold
                tracking-[3px]
                text-white
              "
            >
              HELP CENTER
            </div>

            {/* TITLE */}
            <h1
              className="
                text-5xl
                md:text-7xl
                font-extrabold
                tracking-tight
                text-white
                drop-shadow-[0_4px_25px_rgba(0,0,0,0.8)]
              "
            >
              Coming Soon
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-5
                text-base
                md:text-lg
                leading-relaxed
                text-white/70
                max-w-lg
                mx-auto
              "
            >
              The 7CodeArena Help Center is currently under development.
              Helpful guides, FAQs, and support resources will be available soon.
            </p>

          </div>

        </div>

      </main>


      {/* =====================================================
          FOOTER — NOT BLURRED
          ===================================================== */}
      <div className="relative z-[10000]">
        <Footer2 />
      </div>

    </div>
  );
}