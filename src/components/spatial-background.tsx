import { useEffect, useRef } from "react";

export function SpatialBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    type Particle = { x: number; y: number; z: number; size: number; speed: number; hue: number };
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouse);

    // Init particles — mix of purple and green hues
    for (let i = 0; i < 200; i++) {
      particles.push({
        x: Math.random() * canvas.width - canvas.width / 2,
        y: Math.random() * canvas.height - canvas.height / 2,
        z: Math.random() * 1200,
        size: Math.random() * 1.8 + 0.3,
        speed: Math.random() * 1.8 + 0.4,
        hue: Math.random() > 0.55 ? 258 : 160, // violet or emerald
      });
    }

    const drawGrid = (t: number) => {
      const { x: mx, y: my } = mouseRef.current;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      // Subtle grid pan based on mouse
      const panX = ((mx - cx) / cx) * 30;
      const panY = ((my - cy) / cy) * 15;

      const fov = 320;
      const spacing = 110;
      const horizon = canvas.height * 0.38 + panY * 0.3;
      const speed = (t * 0.04) % spacing;

      // Main perspective grid — violet tint
      ctx.strokeStyle = "rgba(124, 58, 237, 0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = -canvas.width * 2.5 + panX; x <= canvas.width * 2.5 + panX; x += spacing) {
        ctx.moveTo(cx, horizon);
        ctx.lineTo(cx + x, canvas.height + 600);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let z = speed; z < 1200; z += spacing) {
        const scale = fov / (fov + z);
        const y = horizon + (canvas.height - horizon) * scale;
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();

      // Secondary tighter grid — emerald tint
      ctx.strokeStyle = "rgba(16, 185, 129, 0.04)";
      ctx.lineWidth = 1;
      const spacing2 = 55;
      const speed2 = (t * 0.025) % spacing2;
      ctx.beginPath();
      for (let x = -canvas.width * 2.5; x <= canvas.width * 2.5; x += spacing2) {
        ctx.moveTo(cx, horizon);
        ctx.lineTo(cx + x, canvas.height + 600);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let z = speed2; z < 1200; z += spacing2) {
        const scale = fov / (fov + z);
        const y = horizon + (canvas.height - horizon) * scale;
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();
    };

    const render = (time: number) => {
      // Deep space background
      ctx.fillStyle = "hsl(230, 55%, 4%)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawGrid(time);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const fov = 320;
      const { x: mx, y: my } = mouseRef.current;
      const parallaxX = ((mx - cx) / cx) * 8;
      const parallaxY = ((my - cy) / cy) * 8;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.z -= p.speed;

        if (p.z <= 0) {
          p.z = 1200;
          p.x = Math.random() * canvas.width - cx;
          p.y = Math.random() * canvas.height - cy;
        }

        const scale = fov / (fov + p.z);
        const x3d = p.x * scale + cx + parallaxX * (1 - p.z / 1200);
        const y3d = p.y * scale + cy + parallaxY * (1 - p.z / 1200);
        const size3d = Math.max(0.3, p.size * scale);
        const alpha = Math.min(1, (1 - p.z / 1200) * 1.8);

        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x3d, y3d, size3d, 0, Math.PI * 2);
        ctx.fill();

        // Bright core for close particles
        if (p.z < 300) {
          ctx.fillStyle = `hsla(${p.hue}, 100%, 90%, ${alpha * 0.6})`;
          ctx.beginPath();
          ctx.arc(x3d, y3d, size3d * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Vignette — edges fade to deep space
      const vignette = ctx.createRadialGradient(cx, cy, 0, cx, cy, canvas.width * 0.75);
      vignette.addColorStop(0, "rgba(6, 4, 18, 0)");
      vignette.addColorStop(1, "rgba(6, 4, 18, 0.92)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Horizontal scanline sweep — ultra subtle
      const scanY = ((time * 0.012) % (canvas.height + 200)) - 100;
      const scanGrad = ctx.createLinearGradient(0, scanY, 0, scanY + 2);
      scanGrad.addColorStop(0, "rgba(124, 58, 237, 0)");
      scanGrad.addColorStop(0.5, "rgba(124, 58, 237, 0.025)");
      scanGrad.addColorStop(1, "rgba(124, 58, 237, 0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY, canvas.width, 3);

      animationFrameId = requestAnimationFrame(render);
    };

    render(0);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-1] pointer-events-none w-full h-full"
    />
  );
}
