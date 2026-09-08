import { NavLink } from "react-router";
import { Mail, MessageCircle } from "lucide-react";

const footerNavText =
  "inline-block transition-transform duration-300 group-hover:scale-110 text-lg"; // increased from default

const footerNavStyles =
  "group relative cursor-pointer font-medium text-gray-800 " +
  "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 " +
  "after:bg-gradient-to-r after:from-blue-500 after:to-pink-500 " +
  "after:transition-all after:duration-300 hover:after:w-full";

function Footer2() {
  const links = [
    { label: "Help Center", href: "/help" },
    { label: "Careers", href: "/join/team" },
    { label: "Bug Bounty", href: "/bugbounty" },
    { label: "Students", href: "/students" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy/policy" },
  ];

  const joinChannels = [
        { label: "Whatsapp", link: "https://whatsapp.com/channel/0029Vb7WpkRCsU9U6gy4m109", icon: "/whatsapp.svg" },
        { label: "Telegram", link: "https://t.me/official_7codearena", icon: "/telegram.svg" },


  ];

  const socialLinks = [
    { label: "Facebook", icon: "/facebook.svg", link: "https://www.facebook.com/people/7CodeArena/61575742351315/" },
    { label: "LinkedIn", icon: "/linkedin.svg", link: "https://www.linkedin.com/company/7codearena/" },
    //{ label: "Twitter", icon: "/twitter.svg", link: "#" },
    { label: "Instagram", icon: "/instagram.webp", link: "https://www.instagram.com/7codearena/" },
  ];

  const contactInfo = {
    email: "support@7codearena.com",
    phone: "+91 92796 66140",
  };

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-gray-200 
        /* 🌟 Smooth transition configuration */
        transition-all duration-700 ease-in-out
        /* 🎨 Base Gradient setup (Left to Right) */
        bg-gradient-to-r from-[#e0f7fa] via-[#ffffff] to-[#fce4ec]
        /* 🚀 Reverted color coordinates on hover */
        hover:from-[#fce4ec] hover:via-[#ffffff] hover:to-[#e0f7fa]
      ">

      {/* Background layer with pointer-events-none to let hover events pass to the footer */}
      <div className="absolute inset-0 backdrop-blur-[6px] pointer-events-none" />

<div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 py-6 flex flex-col md:flex-row gap-6">

        {/* Left Column */}
<div className="flex flex-col items-start gap-1 md:w-[30%]">
  <img
    src="/7CodeArenaLogo.webp"
    alt="7CodeArena"
    className="w-35 drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]"
  />
  <div className="mt-2 text-left">
    <h1 className="text-lg font-bold text-slate-800 dark:text-white">
      7CODEARENA PRIVATE LIMITED
    </h1>
    <p className="text-sm tracking-wider text-slate-600 dark:text-slate-300">
      <strong className="font-bold text-slate-800 dark:text-white">CIN:</strong> [U62099BR2026PTC084477]
    </p>
    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-xs leading-relaxed">
      <strong className="font-bold text-slate-800 dark:text-white">Office-Address:</strong> Nawab ganj, Katra, Patna City, Sampatchak, Patna - 800008, Bihar
    </p>
  </div>
</div>

        {/* Middle Column */}
<div className="flex flex-col items-center gap-4 w-full md:w-[70%] md:-ml-30">
          {/* Footer Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {links.map((item) =>
              item.href.startsWith("/") ? (
                <NavLink key={item.label} to={item.href} className={footerNavStyles}>
                  <span className={footerNavText}>{item.label}</span>
                </NavLink>
              ) : (
                <a key={item.label} href={item.href} className={footerNavStyles}>
                  <span className={footerNavText}>{item.label}</span>
                </a>
              )
            )}
          </div>

          {/* Join Channels */}
          <div className="flex flex-col items-center gap-2 mt-3">
            <span className="font-bold text-gray-700 text-sm">Join Our Channels</span>
            <div className="flex gap-3">
              {joinChannels.map((channel, index) => (
                <a
                  key={index}
                  href={channel.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                >
                  <img src={channel.icon} alt={channel.label} className="w-6 h-6" />
                  <span className="text-sm font-medium text-blue-600">{channel.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
<div className="flex flex-col items-start gap-2 text-gray-700 text-sm md:w-[15%] md:ml-auto">
          <span className="font-bold">Contact Us:</span>
          {/* Email */}
  <a
    href={`mailto:${contactInfo.email}`}
    className="flex items-center gap-2 hover:underline"
  >
    <Mail size={16} />
    <span>{contactInfo.email}</span>
  </a>

  {/* WhatsApp */}
  <a
    href={`https://wa.me/${contactInfo.phone.replace(/\D/g, "")}`}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-start gap-2 hover:underline"
  >
    <MessageCircle size={17} className="mt-0.5" />

    <span className="flex flex-col">
      <span>{contactInfo.phone}</span>
      <span className="text-xs text-gray-600">
        (WhatsApp only)
      </span>
    </span>
  </a>

          {/* Follow Us inside Right Column */}
          <div className="flex flex-col items-start mt-3 gap-2">
            <span className="font-bold text-gray-700 text-sm">Follow Us On:</span>
            <div className="flex gap-6 mt-2">
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <div className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-100 transition duration-300 " />
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="relative w-7 h-7 transition duration-300 group-hover:scale-125 group-hover:-translate-y-1 ]"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Bottom Copyright */}
<div className="relative text-center text-sm text-gray-700 border-t border-gray-200 py-3">
  Copyright © {new Date().getFullYear()} by 7CodeArena Private Limited | All Rights Reserved.
</div>
    </footer>
  );
}

export default Footer2;