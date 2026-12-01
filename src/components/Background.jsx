import React, { useEffect, useRef } from "react";

/* Fixed HUD backdrop: perspective grid floor, cyan nebula glows,
 * and a soft spotlight that follows the cursor. */
const AnimatedBackground = () => {
  const spot = useRef(null);

  useEffect(() => {
    let raf;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (spot.current) spot.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#01060d]">
      {/* nebula glows */}
      <div className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full bg-cyan-500/10 blur-[140px] animate-blob" />
      <div className="absolute top-1/3 -right-40 w-[36rem] h-[36rem] rounded-full bg-blue-600/10 blur-[140px] animate-blob animation-delay-2000" />
      <div className="absolute -bottom-40 left-1/4 w-[30rem] h-[30rem] rounded-full bg-sky-500/10 blur-[140px] animate-blob animation-delay-4000" />

      {/* flat hud grid */}
      <div className="absolute inset-0 hud-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* perspective floor grid */}
      <div className="absolute inset-x-0 bottom-0 h-[45vh] [perspective:600px] opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="absolute inset-0 origin-bottom [transform:rotateX(70deg)] hud-grid-floor animate-grid-move" />
      </div>

      {/* cursor spotlight */}
      <div
        ref={spot}
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.10),transparent_60%)] will-change-transform"
      />
    </div>
  );
};

export default AnimatedBackground;
