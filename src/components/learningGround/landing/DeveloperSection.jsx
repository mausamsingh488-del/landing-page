import { NavLink } from "react-router";
import Typewriter from "../Typewriter";
import { useMemo } from 'react';



const DeveloperSection = () => {

    

 

  return (
  
  <section data-testid="developer-section"
  id="developer" 
  className="relative select-none py-24 w-full flex flex-col items-center justify-center bg-[#121212] overflow-hidden border-b border-white/5"
>

      
  {/* 1. ARENA Shadow Text (Watermark effect) */}
  <span className="absolute font-noto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[190px] font-black text-white/[0.1] select-none pointer-events-none uppercase tracking-[0.1em] z-0">
    Developer
  </span>

  <div data-testid="cta-section" className="relative z-10 w-full px-8 flex justify-center font-montserrat">
    
    {/* Left Column: Community & XP */}
    <div className="max-w-xl w-full bg-white/5 p-10 rounded-[40px] border border-white/10 backdrop-blur-sm hover:bg-white/[0.08] transition-all duration-300 flex flex-col items-center text-center">
      <div className="flex gap-3 mb-8 justify-center">
<span className="px-6 py-2 bg-red-600 text-white rounded-full text-s font-bold shadow-[0_0_15px_rgba(220,38,38,0.4)] inline-flex items-center gap-2 group">
  {/* Text */}
  <span className="transition-transform duration-300 group-hover:scale-110 inline-block">
Live Battle Problems
    
  </span>

  {/* Live dot */}
  <span
    className="
      w-2.5 h-2.5 rounded-full bg-green-500
      animate-pulse
      shadow-[0_0_8px_rgba(0,255,0,0.7)]
      transform transition-transform duration-300 ease-out
       group-active:scale-95 
    "
    aria-hidden="true"
  />
</span>     </div>
      
      <h3 className="text-3xl font-bold text-white mb-6 text-center">
  <span 
    className="
      inline-block transform transition-all duration-300 ease-out
      hover:scale-115 active:scale-95
      
      /* 🎨 GRADIENT TEXT LAYER: Clips the background to the typewriter font */
      bg-clip-text text-transparent
      bg-gradient-to-r from-[#00b8a3] via-[#00d1b8] to-[#008a7a]
      
      /* 🔄 Reverts gradient color coordinates smoothly on hover */
      hover:from-[#008a7a] hover:via-[#00d1b8] hover:to-[#00b8a3]
    "
  >
    <Typewriter text="Level Up Your Skills" />
  </span>
</h3>
      <p className="text-gray-300 text-lg md:text-lg leading-relaxed mb-10 max-w-md font-montserrat">
  Train with battle-style coding problems at your own pace. Strengthen your fundamentals, refine your strategies, and prepare yourself to dominate real-time arena battles.
</p>
      

<NavLink
  to="/7problem"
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
      <span>Let's Practice</span>
      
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

    {/* Right Column: Career & Business */}
   {/* <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 backdrop-blur-sm hover:bg-white/[0.08] transition-all duration-300">
      <div className="flex gap-4 mb-8">
        <span className="text-3xl filter drop-shadow-md">💼</span>
        <span className="text-3xl filter drop-shadow-md">🏢</span>
      </div>
      
      <h3 className="text-3xl font-bold text-[#b59410] mb-6">Forge Your Career</h3>
      <p className="text-gray-400 mb-10 text-lg leading-relaxed">
        We don't just prepare you for interviews; we bridge the gap between 
        talent and industry leaders. Showcase your Arena stats to top-tier companies.
      </p>
      
      <NavLink to="/Homepage" className="inline-block border-2 border-[#b59410] text-[#b59410] hover:bg-[#b59410] hover:text-white px-10 py-4 rounded-full font-bold transition-all">
        Business Portal &gt;
      </NavLink>
    </div>*/}

  </div>
</section>);
};

export default DeveloperSection;