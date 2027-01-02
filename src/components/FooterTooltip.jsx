import { useEffect, useRef, useState } from "react";

// align="left" keeps the tooltip on screen for links near the left edge
const FooterTooltip = ({ id, label, align = "center", children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close the tooltip on ESC key or a tap elsewhere
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handlePointerDown = (e) => {
      if (!containerRef.current?.contains(e.target)) setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleEsc);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* "!" overrides the global button styles in index.css */}
      <button
        type="button"
        aria-describedby={id}
        onClick={() => setIsOpen(true)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        className="group relative block cursor-pointer hover:text-white font-normal! transform-none! shadow-none! transition-colors! duration-300"
      >
        <span className="relative z-10">{label}</span>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-purple-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -inset-2"></div>
      </button>
      <div
        id={id}
        role="tooltip"
        className={`absolute bottom-full z-20 w-48 sm:w-56 pb-3 transition-opacity duration-200 ${
          align === "left" ? "left-0" : "left-1/2 -translate-x-1/2"
        } ${isOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="relative px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl shadow-xl text-xs leading-relaxed text-center text-gray-200">
          {children}
          <span
            className={`absolute top-full -translate-x-1/2 -translate-y-1/2 rotate-45 w-2.5 h-2.5 bg-gray-800 border-b border-r border-gray-600 ${
              align === "left" ? "left-11" : "left-1/2"
            }`}
          ></span>
        </div>
      </div>
    </div>
  );
};

export default FooterTooltip;
