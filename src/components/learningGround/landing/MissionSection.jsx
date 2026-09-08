import { NavLink } from "react-router";
import Typewriter from "../Typewriter";
import { useMemo } from 'react';

const bubbleGradients = [
      ["#00f0ff", "#00b8a3"],   // cyan-teal
      ["#ff6fff", "#ffca00"],   // pink-yellow
      ["#7f00ff", "#00fff0"],   // purple-cyan
      ["#ff0080", "#ff80ff"],   // magenta-pink
      ["#00ff80", "#00ffff"],   // green-cyan
      ["#ff4500", "#ffb347"],   // orange-gold
      ["#ff1e69", "#87cefa"],   // dodger blue - light blue
    ];

const MissionSection = () => {

    
    
        const missionBubbles = useMemo(() => {
  return Array.from({ length: 25 }, () => {
    const gradient =
      bubbleGradients[
        Math.floor(Math.random() * bubbleGradients.length)
      ];

    return {
      size: 50 + Math.random() * 60,
      duration: 20 + Math.random() * 15,
      delay: Math.random() * 7,
      left: Math.random() * 100,
      gradient,
    };
  });
}, []);


  return (
  <section
      id="mission"
      className="relative select-none min-h-[calc(100dvh-60px)] w-full flex flex-col items-center justify-center py-24 text-center px-8 bg-white overflow-hidden"
    >
      {/* Floating colorful bubbles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {missionBubbles.map((b, i) => (
  <span
    key={i}
    className="absolute rounded-full opacity-50 animate-bubble"
    style={{
      width: `${b.size}px`,
      height: `${b.size}px`,
      left: `${b.left}%`,
      bottom: `-80px`,
      background: `radial-gradient(circle at 30% 30%, ${b.gradient[0]}, ${b.gradient[1]})`,
      animationDuration: `${b.duration}s`,
      animationDelay: `${b.delay}s`,
                transform: "translateZ(0)", // 🔥 forces GPU

    }}
  />
))}
      </div>

      {/* Watermark */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[200px] font-black text-gray-200 select-none pointer-events-none uppercase tracking-[0.25em] z-0 font-noto">
        Mission
      </span>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto font-montserrat">
        <h3 className="text-red-500 font-bold text-3xl mb-10 flex items-center justify-center gap-2">
          Made with
          <span className="relative flex items-center justify-center transform transition-transform duration-300 ease-out hover:scale-120 active:scale-95">
            <span className="text-3xl animate-pulse">❤️</span>
            <span className="absolute text-[10px] uppercase opacity-12">nk</span>
          </span>
          Developed by{" "}
          <span 
  className="
    inline-block transform transition-all duration-300 ease-out 
    hover:scale-125 active:scale-95
    
    /* 🔴 RED GRADIENT TEXT LAYER: Clips background to the font characters */
    bg-clip-text text-transparent
    bg-gradient-to-r from-red-500 via-rose-500 to-amber-600
    
    /* 🔄 Reverts the red gradient coordinates smoothly on hover */
    hover:from-amber-600 hover:via-rose-500 hover:to-red-500
  "
>
  SKy
</span>
        </h3>

        <h2 className="text-3xl md:text-5xl font-bold text-[#1c2b33] mb-8 leading-tight">
          Our mission is to help you{" "}
          <NavLink
  to="/join/team"
  className="
    inline-block cursor-pointer transform transition-all duration-300 ease-out 
    hover:scale-110 active:scale-95
    
    /* 🎨 GRADIENT TEXT LAYER: Clips the background to the text font fill */
    bg-clip-text text-transparent
    bg-gradient-to-r from-[#00b8a3] via-[#00d1b8] to-[#008a7a]
    
    /* 🔄 Reverts gradient color coordinates smoothly on hover */
    hover:from-[#008a7a] hover:via-[#00d1b8] hover:to-[#00b8a3]
  "
>
  Evolve
</NavLink>{" "}
          and land your dream legacy.
        </h2>

        <p className="text-gray-700 max-w-2xl mx-auto text-lg mb-12 italic leading-relaxed">
          At{" "}
          <span className="inline-block font-semibold transform transition-transform duration-300 ease-out hover:scale-105 active:scale-95">
            7CodeArena
          </span>
          , we believe your potential is limitless. Whether you're conquering your first algorithm or leading a guild, we are here to fuel your journey to the top.
        </p>

        <NavLink
  to="/join/team"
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
      <span>Join Our Team</span>
      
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

     
    </section>);
};

export default MissionSection;