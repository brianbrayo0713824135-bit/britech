import { useEffect, useRef } from "react";

export function LiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const count = Math.min(60, Math.floor((width * height) / 24000));
    const stars = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * 900 + 100,
      speed: 0.35 + Math.random() * 0.55,
      color: i % 3 === 0 ? "34, 211, 238" : "139, 92, 246",
    }));

    const draw = () => {
      const scrollY = window.scrollY || 0;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const focal = 420;

      for (const s of stars) {
        s.z -= s.speed;
        if (s.z < 40) {
          s.z = 1000;
          s.x = (Math.random() - 0.5) * width * 1.4;
          s.y = (Math.random() - 0.5) * height * 1.4;
        }
        const scale = focal / s.z;
        const px = cx + s.x * scale;
        const py = cy + ((s.y - (scrollY * 0.12)) % (height * 1.4)) * scale;
        const radius = Math.max(0.7, Math.min(2.8, scale * 2.2));
        const alpha = Math.max(0.08, Math.min(0.65, 1 - s.z / 1000));

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="live-bg-canvas" aria-hidden="true" />;
}
