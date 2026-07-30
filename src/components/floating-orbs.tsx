import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Individual orb that drifts and reacts to mouse at different speeds
function Orb({
  size,
  color,
  initialX,
  initialY,
  parallaxStrength,
  blur,
  opacity,
  duration,
}: {
  size: number;
  color: string;
  initialX: string;
  initialY: string;
  parallaxStrength: number;
  blur: number;
  opacity: number;
  duration: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 30, damping: 40 });
  const springY = useSpring(y, { stiffness: 30, damping: 40 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      x.set(((e.clientX - cx) / cx) * parallaxStrength);
      y.set(((e.clientY - cy) / cy) * parallaxStrength);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [parallaxStrength, x, y]);

  return (
    <motion.div
      className="fixed pointer-events-none z-0"
      style={{
        left: initialX,
        top: initialY,
        x: springX,
        y: springY,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        filter: `blur(${blur}px)`,
        opacity,
      }}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [opacity, opacity * 1.4, opacity],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        repeatType: "reverse",
      }}
    />
  );
}

export function FloatingOrbs() {
  return (
    <>
      {/* Large background nebula blobs */}
      <Orb size={600} color="radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)"
        initialX="-10%" initialY="5%" parallaxStrength={-25} blur={0} opacity={1} duration={8} />
      <Orb size={500} color="radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)"
        initialX="60%" initialY="50%" parallaxStrength={20} blur={0} opacity={1} duration={11} />
      <Orb size={400} color="radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 70%)"
        initialX="75%" initialY="-5%" parallaxStrength={-15} blur={0} opacity={1} duration={9} />
      <Orb size={300} color="radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 70%)"
        initialX="20%" initialY="70%" parallaxStrength={30} blur={0} opacity={1} duration={13} />

      {/* Tight glowing orbs */}
      <Orb size={120} color="radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)"
        initialX="15%" initialY="20%" parallaxStrength={-40} blur={20} opacity={0.7} duration={6} />
      <Orb size={80} color="radial-gradient(circle, rgba(16,185,129,0.6) 0%, transparent 70%)"
        initialX="80%" initialY="30%" parallaxStrength={50} blur={15} opacity={0.6} duration={7} />
      <Orb size={60} color="radial-gradient(circle, rgba(139,92,246,0.7) 0%, transparent 70%)"
        initialX="55%" initialY="75%" parallaxStrength={-30} blur={12} opacity={0.5} duration={5} />
      <Orb size={90} color="radial-gradient(circle, rgba(16,185,129,0.5) 0%, transparent 70%)"
        initialX="5%" initialY="60%" parallaxStrength={45} blur={18} opacity={0.55} duration={9} />
    </>
  );
}
