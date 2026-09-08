import { NavLink } from "react-router";
import GameLandingPage from "../../../pages/battleArena/LandingPage";
import Typewriter from "../Typewriter";

const BattleSection = () => {
  return (<section 
  id="battleArena" 
  className="relative select-none py-10 w-full flex items-center justify-center bg-[#1a1a1a] overflow-hidden"
>


 <span
  className="
    absolute left-1/2 -translate-x-1/2
    text-[100px] md:text-[200px]
    font-black font-noto
    text-white/[0.1]
    select-none pointer-events-none
    uppercase tracking-[0.2em]
    z-0
    whitespace-nowrap
  "
>
  BattleA
</span>

  <div className="relative z-10 w-full max-w-[1400px] flex flex-col lg:flex-row items-center justify-between px-12 gap-8">
    
    {/* LEFT SIDE: Content */}
   
<div className="w-full lg:w-[40%] flex flex-col items-start justify-center text-left h-full">
  
  {/* Icon - Centered horizontally while everything else stays left */}
  <div className="w-full flex justify-center lg:justify-center mb-6"> 
    <div
  className="
    w-16 h-16
    bg-gradient-to-br from-[#00b8a3] to-[#00d1b2]
    rounded-2xl
    flex items-center justify-center
    shadow-[0_0_30px_rgba(0,184,163,0.3)]
    transition-transform duration-300
    hover:rotate-12
    group
  "
>
  <span
    className="
      text-white text-2xl font-bold inline-block
      transform transition-transform duration-300 ease-out
      group-hover:scale-125
      group-active:scale-95
    "
  >
    &lt;/&gt;
  </span>
</div>
  </div>
  
  {/* Heading - Remains Left Aligned */}
<h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight font-montserrat">
  Enter Into the <br />
  <NavLink
  to="/accounts/login?redirectTo=/game"
  aria-label="Battle Arena"
  className="
    inline-block cursor-pointer
    transform transition-all duration-300 ease-out
    hover:scale-110 active:scale-95

    /* 🎨 GRADIENT TEXT LAYER: Clips the background to the text font fill */
    bg-clip-text text-transparent
    bg-gradient-to-r from-[#00b8a3] via-[#00d1b8] to-[#008a7a]
    
    /* 🔄 Reverts gradient color coordinates smoothly on hover */
    hover:from-[#008a7a] hover:via-[#00d1b8] hover:to-[#00b8a3]
  "
>
  <Typewriter text="Battle/Arena" />
</NavLink>
</h2>

  {/* Paragraph - Remains Left Aligned */}
<p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-16 max-w-md font-montserrat">
  Don't just code,{" "}
  <span
    className="
      inline-block text-white font-semibold
      transform transition-transform duration-300 ease-out
      hover:scale-110 active:scale-95
    "
  >
                                Compete

  </span>
  . Engage with a high-performance battle engine
  designed to test your logic in real-time.
</p>

  {/* Stats - Remains Left Aligned */}
  <div className="flex gap-4 opacity-90 font-montserrat">
  <div className="border-l-2 border-[#00b8a3] pl-4">
    <p
      className="
        text-white font-bold text-2xl inline-block
        transform transition-transform duration-300 ease-out
        hover:scale-110 active:scale-95
      "
    >
      2+
    </p>
    <p className="text-gray-500 text-s uppercase">Languages</p>
  </div>

<div className="border-l-2 border-[#00b8a3] pl-4">
  <p
    className="
      flex items-center gap-2
      text-white font-bold text-2xl
      group
    "
  >
    {/* Live text */}
    <span
      className="
        inline-block
        transform transition-transform duration-300 ease-out
        group-hover:scale-110 group-active:scale-95
      "
    >
      Live
    </span>

    {/* Live dot */}
    <span
      className="
        w-2.5 h-2.5 rounded-full bg-red-500
        animate-pulse
        shadow-[0_0_8px_rgba(255,0,0,0.7)]
        transform transition-transform duration-300 ease-out
        group-hover:scale-125 group-active:scale-95
      "
      aria-hidden="true"
    />
  </p>

  <p className="text-gray-500 text-s uppercase">PvP Battles</p>
</div>
</div>
</div>

    {/* RIGHT SIDE: Game Component */}
    <div className="w-full lg:w-2/3 flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[800px] h-[550px] rounded-[40px] border-[6px] border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden">
        <div className="absolute inset-0 pointer-events-auto">
           <GameLandingPage /> 
        </div>
      </div>
    </div>

  </div>
</section>);
};

export default BattleSection;