import React, { useState, useRef, useEffect } from "react";
import Header2 from "./Header";
import Footer2 from "./Footer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import axiosClient from "../../utils/axiosClient"; // ✅ Use backend
import { Helmet } from 'react-helmet-async';

/* ---------------- STARS ---------------- */
const Stars = ({ rating = 0 }) => {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const fullStars = Math.floor(safeRating);
  const hasHalf = safeRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1 text-yellow-400 text-sm">
      {Array.from({ length: fullStars }).map((_, i) => (
        <span key={`full-${i}`}>★</span>
      ))}
      {hasHalf && <span>⯨</span>}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <span key={`empty-${i}`} className="text-gray-300">★</span>
      ))}
      <span className="text-gray-600 ml-1 text-xs">({safeRating.toFixed(1)})</span>
    </div>
  );
};

/* ---------------- COURSE PAGE ---------------- */
export default function CoursePage() {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [courseReviews, setCourseReviews] = useState({});
  const [showReviewForm, setShowReviewForm] = useState(false);


  /* ---------------- FETCH COURSES ---------------- */
  const fetchCourses = async () => {
    try {
      const res = await axiosClient.get("/course/getcourses");
      setCourses(res.data || []);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  /* ---------------- FETCH REVIEWS ---------------- */
  const fetchReviews = async (courseId) => {
    try {
      const res = await axiosClient.get(`/course/getreviews/${courseId}`);
      setCourseReviews((prev) => ({
        ...prev,
        [courseId]: res.data || [],
      }));
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
    }
  };

  /* ---------------- TOGGLE SECTION ---------------- */
  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  /* ---------------- COMPARE LOGIC ---------------- */
  const handleCompare = (course) => {
    if (selected.length > 0 && selected[0].category !== course.category) {
      alert("Compare within same category");
      return;
    }

    const exists = selected.find((c) => c._id === course._id);
    if (exists) setSelected(selected.filter((c) => c._id !== course._id));
    else if (selected.length < 4) setSelected([...selected, course]);
    else alert("Max 4 courses");
  };

  const categories = [...new Set(courses.map((c) => c.category))];
  const featuredCourses = courses.filter((c) => c.featured);
  const isFeaturedExpanded = expandedSections["featured"];
  const displayedFeatured = featuredCourses.slice(0, 7);

  return (
    <div className="relative min-h-screen flex flex-col font-sans">
      {/* SEO Metadata */}
    <Helmet>
  <title>Programming Courses & Tutorials | 7CodeArena</title>
  <meta name="description" content="Explore our library of specialized programming courses. Compare features, read student reviews, and master technologies like React, Java, and C++." />
  <meta name="keywords" content="coding courses, learn programming, software engineering tutorials, compare coding bootcamps" />
  
  {/* Render Schema only when courses are loaded */}
  {courses.length > 0 && (
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": courses.map((course, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "Course",
            "url": `https://7codearena.com/courses/${course._id}`,
            "name": course.title,
            "description": `A ${course.category} course with ${course.chapters} chapters.`,
            "provider": {
              "@type": "Organization",
              "name": "7CodeArena",
              "sameAs": "https://7codearena.com"
            }
          }
        }))
      })}
    </script>
  )}

  {/* Open Graph for Social Media */}
  <meta property="og:title" content="Expert Coding Courses - 7CodeArena" />
  <meta property="og:description" content="Level up your skills with our curated selection of featured coding courses." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://7codearena.com/courses" />
  {/* Optional: Add a thumbnail image for social shares */}
  <meta property="og:image" content="https://7codearena.com/og-image.jpg" />
  
  <link rel="canonical" href="https://7codearena.com/courses" />
</Helmet>


      <Header2 />

      <main
        className="flex-grow py-10"
        style={{
          background: `
            radial-gradient(circle at 50% 10%, #ec4899, transparent 40%),
            radial-gradient(circle at 20% 90%, #10b981, transparent 35%),
            radial-gradient(circle at 80% 90%, #22d3ee, transparent 35%),
            #020617
          `,
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* FEATURED COURSES */}
          <Section
            title="Featured Courses 🔥🔥🔥"
            className="text-2xl"
            courses={displayedFeatured}
            handleCompare={handleCompare}
            setActiveModal={setActiveModal}
            selected={selected}
            isFeaturedSection={true}
            isExpanded={isFeaturedExpanded}
            toggleSection={() => toggleSection("featured")}
            totalCourses={featuredCourses.length}
            fetchReviews={fetchReviews}
          />

          {/* CATEGORY SECTIONS */}
          {categories.map((cat) => {
            const allCourses = courses.filter((c) => c.category === cat);
            const isExpanded = expandedSections[cat];
            return (
              <Section
                key={cat}
                title={cat}
                courses={allCourses}
                handleCompare={handleCompare}
                setActiveModal={setActiveModal}
                selected={selected}
                isFeaturedSection={false}
                isExpanded={isExpanded}
                toggleSection={() => toggleSection(cat)}
                totalCourses={allCourses.length}
                fetchReviews={fetchReviews}
              />
            );
          })}
        </div>
      </main>

      {/* FLOATING COMPARE */}
      {selected.length > 0 && (
        <button
          onClick={() => setActiveModal({ type: "compare" })}
          className="fixed bottom-8 right-8 bg-blue-600 text-white px-6 py-3 rounded-full shadow-xl hover:scale-105 transition"
        >
          Compare ({selected.length}/4)
        </button>
      )}

      {/* MODAL */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-xl max-w-3xl w-full">
            {activeModal.type === "details" && (
              <>
                <h2 className="font-bold text-xl mb-3">{activeModal.title}</h2>
                <div className="mb-3">
                  <h4 className="font-semibold">Topics</h4>
                  <ul className="list-disc pl-5 text-sm">
                    {activeModal.topics?.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold">Projects</h4>
                  <ul className="list-disc pl-5 text-sm">
                    {activeModal.projects?.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <button className="mt-3 w-full bg-green-500 text-white py-2 rounded-lg font-bold">
                  Buy {activeModal.price}
                </button>
              </>
            )}

   {activeModal.type === "reviews" && (
  <>
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-xl font-bold">{activeModal.title} - Reviews</h2>

      <button
        onClick={() => setShowReviewForm(true)}
        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:scale-105 transition cursor-pointer"
      >
        + Add Review
      </button>
    </div>

    {/* Reviews List */}
    <div className="custom-scroll space-y-3 max-h-64 overflow-y-auto pr-2">
      {(courseReviews[activeModal.id] || []).length === 0 ? (
        <p className="text-sm text-gray-400">No reviews yet</p>
      ) : (
        courseReviews[activeModal.id].map((r, i) => (
          <div key={i} className="border p-3 rounded-lg">
            <p className="font-semibold">{r.user}</p>
            <p className="text-yellow-400">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
            <p className="text-sm text-gray-600">{r.comment}</p>
          </div>
        ))
      )}
    </div>

    {/* 🔥 REVIEW FORM */}
    {showReviewForm && (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="bg-white p-5 rounded-xl w-full max-w-md">
          <h3 className="text-lg font-bold mb-3">Add Review</h3>

          {/* Star selector */}
          <div className="flex gap-1 mb-3 text-2xl cursor-pointer">
            {[1,2,3,4,5].map((star) => {
              const isActive = star <= (hoverRating || userRating);
              return (
                <span
                  key={star}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setUserRating(star)}
                  className={`transition-all duration-200 ${isActive ? "text-yellow-400" : "text-gray-300"}`}
                >★</span>
              );
            })}
          </div>

          {/* Textarea */}
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Write your review..."
            className="w-full border rounded p-2 text-sm mb-3"
          />

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={async () => {
                if (!userRating || !reviewText) return alert("Please add rating & review");

                const newReview = { user: "You", rating: userRating, comment: reviewText };

                try {
                  // 🔥 Save to backend
                  await axiosClient.post("/course/addreviews", { courseId: activeModal.id, review: newReview });

                  setCourseReviews((prev) => ({
                    ...prev,
                    [activeModal.id]: [newReview, ...(prev[activeModal.id] || [])],
                  }));

                  setUserRating(0);
                  setReviewText("");
                  setShowReviewForm(false);
                } catch (err) {
                  console.error(err);
                  alert("Failed to submit review");
                }
              }}
              className="flex-1 bg-green-600 text-white py-2 rounded hover:scale-105 transition"
            >
              Submit
            </button>

            <button
              onClick={() => setShowReviewForm(false)}
              className="flex-1 bg-gray-300 py-2 rounded hover:scale-105 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )}
  </>
)}

            {activeModal.type === "compare" && (
              <div>
                <h2 className="text-xl font-bold mb-4">Course Comparison</h2>
                <div className="overflow-x-auto">
                  <table className="w-full border">
                    <thead>
                      <tr>
                        <th className="p-2 border">Feature</th>
                        {selected.map((c) => (
                          <th key={c._id} className="p-2 border">{c.title}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* Topics & Projects Rows */}
                      {(() => {
                        const maxTopics = Math.max(...selected.map((c) => c.topics?.length || 0));
                        return Array.from({ length: maxTopics }).map((_, i) => (
                          <tr key={`topic-${i}`}>
                            {i === 0 && (
                              <td rowSpan={maxTopics} className="p-2 border font-bold align-top">Topics</td>
                            )}
                            {selected.map((c) => (
                              <td key={c._id} className="p-2 border text-sm">{c.topics[i] || ""}</td>
                            ))}
                          </tr>
                        ));
                      })()}

                      {(() => {
                        const maxProjects = Math.max(...selected.map((c) => c.projects?.length || 0));
                        return Array.from({ length: maxProjects }).map((_, i) => (
                          <tr key={`project-${i}`}>
                            {i === 0 && (
                              <td rowSpan={maxProjects} className="p-2 border font-bold align-top">Projects</td>
                            )}
                            {selected.map((c) => (
                              <td key={c._id} className="p-2 border text-sm">{c.projects[i] || ""}</td>
                            ))}
                          </tr>
                        ));
                      })()}

                      {/* PRICE ROW */}
                      <tr>
                        <td className="p-2 border font-bold">Price & Buy</td>
                        {selected.map((c) => (
                          <td key={c._id} className="p-2 border text-center">
                            <p className="text-lg font-bold text-gray-800 mb-2">{c.price}</p>
                            <button className="w-full bg-green-500 text-white py-1 rounded font-semibold">Buy Now</button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={() => { setSelected([]); setActiveModal(null); }}
                  className="mt-4 w-full bg-red-500 text-white py-2 rounded cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            )}

            <button
              onClick={() => { setActiveModal(null); setShowReviewForm(false); }}
              className="mt-4 w-full bg-red-500 text-white py-2 rounded cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer2 />

      {/* COMING SOON OVERLAY */}
<div className="fixed inset-0 z-[100] bg-black/45 backdrop-blur-md flex items-center justify-center">
  <div className="text-center px-8 py-6 max-w-lg">

    <div className="inline-block px-4 py-1.5 mb-5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-bold tracking-[0.2em] uppercase">
      7CodeArena Courses
    </div>

    <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-2xl">
      Coming Soon
    </h1>

    <p className="mt-5 text-base md:text-lg text-white/75 leading-relaxed">
      Our premium programming courses are currently under development.
      Get ready to learn, build and level up.
    </p>

  </div>
</div>

    </div>
  );
}

/* ---------------- SECTION ---------------- */
const Section = ({
  title,
  courses,
  handleCompare,
  setActiveModal,
  selected,
  isFeaturedSection,
  isExpanded,
  toggleSection,
  totalCourses,
  className,
  fetchReviews,
}) => {
  const scrollRef = useRef();
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setShowLeft(scrollLeft > 10);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 50);
  };

  useEffect(() => { setTimeout(checkScroll, 100); }, [courses, isExpanded]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = 320;
    el.scrollBy({ left: dir === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    setTimeout(checkScroll, 300);
  };

  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-4">
        <h2 className={`font-semibold text-white ${className || "text-xl"}`}>{title}</h2>
        {totalCourses > 4 && (
          <button
            onClick={toggleSection}
            className="bg-white px-4 py-2 rounded shadow text-sm font-semibold hover:bg-gray-100 cursor-pointer"
          >
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        )}
      </div>

      <div className="relative">
        {!isExpanded && showLeft && <button onClick={() => scroll("left")} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md hover:bg-white shadow-md p-2 rounded-full transition hover:scale-110 cursor-pointer"><ChevronLeft size={20} /></button>}
        {!isExpanded && showRight && <button onClick={() => scroll("right")} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md hover:bg-white shadow-md p-2 rounded-full transition hover:scale-110 cursor-pointer"><ChevronRight size={20} /></button>}

        <div ref={scrollRef} onScroll={checkScroll} className={`${isExpanded ? "flex flex-wrap justify-center gap-6" : "flex gap-6 overflow-x-auto scrollbar-hide px-10"}`}>
          {courses.map((course) => (
            <div key={course._id} className="w-[280px] flex-shrink-0">
              <CourseCard
                course={course}
                selected={selected}
                onCompare={handleCompare}
                onDetails={() => setActiveModal({ ...course, type: "details" })}
onReviews={() => {
    fetchReviews(course.id); // ✅ fetch reviews first
    setActiveModal({ ...course, type: "reviews" }); // ✅ open review modal
  }}
                  isFeaturedSection={isFeaturedSection}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------- CARD ---------------- */
const CourseCard = ({ course, onCompare, onDetails, onReviews, selected, isFeaturedSection }) => {
  const isSelected = selected.some((c) => c._id === course._id);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">
      <div className={`group h-40 ${course.color} p-5 relative flex flex-col justify-between text-white`}>
        {isFeaturedSection && <span className="absolute top-0 left-0 bg-yellow-400 text-black text-xs px-2 py-1 rounded font-bold">⭐ Recommended</span>}
        <h3 onClick={onDetails} className="text-lg mt-2 font-bold cursor-pointer group-hover:underline transition">{course.title}</h3>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between">
          <div onClick={onReviews} className="bg-black/70 text-white rounded-full px-3 py-2 text-xs font-semibold shadow-lg opacity-40 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 cursor-pointer">See Reviews</div>
          <div onClick={onDetails} className="bg-white text-black rounded-full px-4 py-2 text-sm font-semibold shadow-lg opacity-40 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 cursor-pointer">See Details</div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-700">{course.chapters}</p>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Chapters</p>
            </div>
            <div className="h-8 w-[1px] bg-gray-200"></div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-700">{course.items}</p>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Items</p>
            </div>
          </div>

          <button className="bg-green-500 text-white text-sm px-3 py-1 rounded-lg font-bold hover:scale-110 transition cursor-pointer">Buy {course.price}</button>
        </div>

        <div className="flex items-center justify-between mb-2">
          <Stars rating={course.rating} />
          <span className="text-xs text-gray-500">{course.reviews || 0} reviews</span>
        </div>

        <button
          onClick={() => onCompare(course)}
          className={`w-full py-2 rounded-lg text-sm font-semibold transition hover:scale-105 cursor-pointer ${isSelected ? "bg-red-500 text-white" : "border border-gray-300 hover:border-blue-500 hover:text-blue-500"}`}
        >
          {isSelected ? "Remove from Compare" : "Add to Compare"}
        </button>
      </div>
    </div>
  );
};