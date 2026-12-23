import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-opacity duration-200 ${
        isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="flex h-12 w-12 items-center justify-center rounded-full border cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:scale-95"
        style={{
          backgroundColor: "var(--ca-primary)",
          borderColor: "var(--ca-border-strong)",
          color: "#FFFFFF",
          boxShadow: "var(--ca-shadow-md)",
        }}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </div>
  );
};

export default BackToTop;
