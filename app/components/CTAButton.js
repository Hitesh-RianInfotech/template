"use client";

export default function CTAButton({
  children = "YES! I WANT THIS AI SYSTEM FOR JUST ₹299/-",
  className = "",
  onClick,
  type = "button",
  variant = "primary",
}) {
  const baseClasses =
    "relative font-bold rounded-md transition-all shadow-md text-base md:text-lg px-6 md:px-8 py-3 md:py-4 cursor-pointer overflow-hidden";
  const primaryClasses = "text-black"; // bg handled by styled-jsx for smoother gradient

  const classes =
    variant === "custom"
      ? `${baseClasses} cta-anim ${className}`
      : `${baseClasses} cta-primary cta-anim ${primaryClasses} ${className}`;

  return (
    <>
      <button type={type} onClick={onClick} className={classes}>
        {children}
      </button>
      <style jsx>{`
        .cta-primary {
          /* Brand color gradient: base -> lighter brand -> base */
          background: linear-gradient(
            90deg,
            rgba(244,142,23,1) 0%,      /* #F48E17 base */
            rgba(255,173,65,1) 50%,     /* lighter shade of brand */
            rgba(244,142,23,1) 100%     /* #F48E17 base */
          );
          background-size: 200% 200%;
          animation: gradientShift 6s ease-in-out infinite;
        }

        /* Shimmer/light sweep overlay */
        .cta-primary::after {
          content: '';
          position: absolute;
          top: -20%;
          left: -30%;
          width: 60%;
          height: 140%;
          background: linear-gradient(
            115deg,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.18) 50%,
            rgba(255,255,255,0) 100%
          );
          transform: translateX(-120%) rotate(8deg);
          filter: blur(0.5px);
          pointer-events: none;
          animation: shine 5.5s ease-in-out infinite;
        }

        .cta-anim {
          /* Subtle left-right wiggle */
          animation: gradientShift 6s ease-in-out infinite, wiggle 2.8s ease-in-out infinite;
          box-shadow: 0 0 0 rgba(244,142,23,0.0);
        }

        .cta-anim:hover {
          transform: translateY(-1px) scale(1.01);
        }

        /* Add a soft glow pulse every few seconds */
        .cta-anim {
          animation: gradientShift 6s ease-in-out infinite, wiggle 0.5s ease-in-out infinite, glowPulse 4.5s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes wiggle {
          0% { transform: translateX(0); }
          50% { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }

        @keyframes glowPulse {
          0% { box-shadow: 0 0 0 rgba(244,142,23,0.0); }
          40% { box-shadow: 0 0 16px rgba(244,142,23,0.45); }
          100% { box-shadow: 0 0 0 rgba(244,142,23,0.0); }
        }

        @keyframes shine {
          0% { transform: translateX(-140%) rotate(8deg); opacity: 0; }
          10% { opacity: 1; }
          50% { transform: translateX(220%) rotate(8deg); opacity: 1; }
          60% { opacity: 0; }
          100% { transform: translateX(220%) rotate(8deg); opacity: 0; }
        }
      `}</style>
    </>
  );
}


