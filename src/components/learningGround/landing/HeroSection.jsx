import { NavLink, Link } from 'react-router';
import { useRef, useMemo  } from 'react';
import Typewriter from "../Typewriter";
import { useBubbleCanvas } from "../../../hooks/useBubbleCanvas";



const HeroSection = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const bubbleGradients = useMemo(() => [
  ["#00f0ff", "#00b8a3"],
  ["#ff6fff", "#ffca00"],
  ["#7f00ff", "#00fff0"],
  ["#ff0080", "#ff80ff"],
  ["#00ff80", "#00ffff"],
  ["#ff4500", "#ffb347"],
  ["#ff1e69", "#87cefa"],
], []);

  useBubbleCanvas(canvasRef, bubbleGradients);

  return (
    
    <section
      ref={containerRef}
      className="relative w-full flex flex-col items-center justify-center overflow-hidden py-[150px]"
      style={{ minHeight: "700px" }}
    >
      {/* 🔥 Bubble Layer (always behind) */}
      <canvas
      ref={canvasRef}
      className="absolute inset-0 z-[1] pointer-events-none w-full h-full"
      style={{ display: "block" }}
    />
    
      {/* 🔥 Content Layer (always above bubbles) */}
      <div className="relative w-full max-w-6xl flex justify-center items-center z-[10]">
        
        {/* Shadow Text */}
        <span
          className="absolute mt-8 -top-32 md:-top-55 left-1/2 -translate-x-1/2
                     text-[120px] md:text-[250px] font-black text-black/10
                     select-none pointer-events-none uppercase tracking-widest z-[5] font-noto"
        >
          Vision
        </span>
    
        {/* Main Card */}
        <div
  className="
    relative select-none w-full rounded-[40px] py-6 mt-3 text-center
    shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[10]
    
    /* 🔄 Keep original rotate layout but expand transition target */
    transform -rotate-3 hover:rotate-0 duration-500
    transition-all 

    /* 🎨 Original Gradient (Left to Right) */
    bg-gradient-to-r from-[#fce4ec] via-[#ffffff] to-[#e0f7fa]

    {/* 🌟 NEW: Reverted Colors on Hover (Right side moves to Left side) */}
    hover:from-[#e0f7fa] hover:via-[#ffffff] hover:to-[#fce4ec]
  "
  style={{ isolation: "isolate" }} // ✅ fixes transform stacking issues
>
  
  {/* Heading */}
  <h2 className="text-5xl md:text-7xl font-bold text-[#1c2b33] p-1 mb-3 tracking-tight font-montserrat">
    Step into the{" "}
    <NavLink
      to="/accounts/signup"
      className="inline-block hover:scale-110 transition-transform duration-300"
    >
      <span className="universe-text">
        <Typewriter text="7-Universe" />
      </span>
    </NavLink>
  </h2>

  {/* Paragraph */}
  <p className="text-[#1c2b33] text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-3 font-montserrat">
    <span className="inline-block transform transition-transform duration-300 ease-out hover:scale-110 active:scale-95">
      7CodeArena
    </span>{" "}
    is the one-stop for developers to connect, conquer Battles, and grow far beyond the job.
    <br />
    <span className="font-bold font-montserrat">
  <span 
    className="
      inline-block transform transition-all duration-300 ease-out 
      hover:scale-110 active:scale-95
      
      /* 🎨 GRADIENT TEXT LAYER: Clips the background to the text font fill */
      bg-clip-text text-transparent
      bg-gradient-to-r from-[#00b8a3] via-[#00d1b8] to-[#008a7a]
      
      /* 🔄 Reverts gradient color coordinates smoothly on hover */
      hover:from-[#008a7a] hover:via-[#00d1b8] hover:to-[#00b8a3]
    "
  >
    Level up your career!
  </span>
</span>
  </p>

  {/* CTA */}
  <NavLink
  to="/accounts/signup"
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
      
      /* 🎨 1. DIV GRADIENT COLOR: Base gradient setup */
      bg-gradient-to-r from-[#00b8a3] via-[#00d1b8] to-[#008a7a]
      
      /* 🔄 Reverts color coordinates smoothly on hover */
      hover:from-[#008a7a] hover:via-[#00d1b8] hover:to-[#00b8a3]
    "
  >
    {/* Text Layer split to isolate the arrow */}
    <span className="inline-flex items-center gap-1 transform transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-95 z-10">
      <span>Create Account</span>
      
      {/* ⚪ 2. ARROW MECHANICS: Pure white color maintained, slides to the edge */}
      <span 
        className="
          inline-block text-white transition-all duration-500 ease-out
          group-hover:translate-x-[calc(1.5rem-4px)]
        "
      >
        →
      </span>
    </span>

    {/* 🌟 3. FULL-WIDTH UNDERLINE: Expands to cover 100% of the div width */}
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
      </div>
    </section>
  );
};

export default HeroSection;