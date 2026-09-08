import { NavLink } from "react-router";
import Typewriter from "../Typewriter";

const ExploreSection = () => {
  return (
    <section
      id="explore"
      className="relative select-none py-30 w-full flex flex-col items-center justify-center
                 bg-[#1a1a1a] text-center overflow-hidden"
    >
      {/* EXPLORE Shadow Text */}
      <span
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   text-[100px] md:text-[200px] font-black text-white/[0.1]
                   select-none pointer-events-none uppercase tracking-[0.2em]
                   z-0 font-noto"
      >
        Explore
      </span>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">

        {/* Rocket */}
        <NavLink to="/explore7" className="inline-block">
          <div
            className="
              w-20 h-20 bg-gradient-to-br from-[#00b8a3] to-[#00d1b2]
              rounded-3xl flex items-center justify-center mb-8
              shadow-[0_10px_30px_rgba(0,184,163,0.3)]
              cursor-pointer rocket-box
            "
          >
            <span className="rocket-idle">
              <span className="rocket-core">🚀</span>
            </span>
          </div>
        </NavLink>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight font-montserrat">
          <span className="inline-block transition-transform duration-300 ease-out hover:scale-110 active:scale-95">
            Ignite Your <Typewriter text="Experience" />
          </span>
        </h2>

        {/* Paragraph */}
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl font-montserrat">
          <span className="inline-block text-gray-200 transition-transform duration-300 ease-out hover:scale-110 active:scale-95">
            7CodeArena
          </span>{" "}
          Explore is your tactical roadmap. We provide the structure you need
          to bridge the gap between “learning to code” and “dominating the
          arena” in your professional IT career.
        </p>

        {/* CTA */}
        <NavLink
  to="/explore7"
  className="
    group relative select-none cursor-pointer p-[1px] inline-flex items-center justify-center
    overflow-hidden shadow-sm rounded-full font-montserrat hover:shadow-xl
    hover:rounded-none transition-all duration-300 ease-out hover:duration-0
  "
>
  {/* The Small Rotating Border Line */}
  <span 
    className="
      absolute inset-[-300%] pointer-events-none
      animate-[spin_4s_linear_infinite] 
      bg-[conic-gradient(from_0deg,transparent_75%,#26ebd3_90%,#00b8a3_95%,#008a7a_100%)]
      group-hover:hidden
    " 
  />

  {/* The Button Body */}
  <span
    className="
      relative inline-flex items-center justify-center text-white text-lg font-semibold
      py-4 px-10 rounded-full w-full h-full
      group-hover:rounded-none transition-all duration-300 ease-out hover:duration-0
      
      /* 🎨 DIV GRADIENT COLOR: Base gradient setup */
      bg-gradient-to-r from-[#00b8a3] via-[#00d1b8] to-[#008a7a]
      
      /* 🔄 Reverts color coordinates smoothly on hover */
      hover:from-[#008a7a] hover:via-[#00d1b8] hover:to-[#00b8a3]
    "
  >
    {/* Text Layer split to isolate the arrow */}
    <span className="inline-flex items-center gap-1 transform transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-95 z-10">
      <span>Let's Explore</span>
      
      {/* ⚪ ARROW MECHANICS: Pure white color maintained, slides to the edge */}
      <span 
        className="
          inline-block text-white transition-all duration-500 ease-out
          group-hover:translate-x-[calc(1.5rem-4px)]
        "
      >
        →
      </span>
    </span>

    {/* 🌟 FULL-WIDTH UNDERLINE: Expands to cover 100% of the div width */}
    <span
      className="
        absolute left-0 bottom-0 h-[3px] w-0 bg-[#008a7a] brightness-75
        transition-all duration-300 ease-out
        group-hover:w-full z-20
      "
    />
  </span>
</NavLink>
      </div>
    </section>
  );
};

export default ExploreSection;