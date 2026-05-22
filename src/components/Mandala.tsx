import { motion } from "framer-motion";

export function Mandala({ className = "", size = 600 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`pointer-events-none ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
    >
      <defs>
        <radialGradient id="g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="oklch(0.85 0.16 70)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="oklch(0.85 0.16 70)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="none" stroke="url(#g)" strokeWidth="0.4" />
      {Array.from({ length: 24 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 15} 100 100)`}>
          <path
            d="M100 5 C 105 40, 115 60, 100 100 C 85 60, 95 40, 100 5 Z"
            fill="none"
            stroke="oklch(0.82 0.16 65)"
            strokeWidth="0.3"
            opacity="0.7"
          />
        </g>
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`p${i}`} transform={`rotate(${i * 30} 100 100)`}>
          <circle cx="100" cy="30" r="2" fill="oklch(0.85 0.15 75)" opacity="0.8" />
        </g>
      ))}
      <circle cx="100" cy="100" r="40" fill="none" stroke="oklch(0.82 0.16 65)" strokeWidth="0.4" opacity="0.6" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="oklch(0.82 0.16 65)" strokeWidth="0.3" opacity="0.5" />
      <circle cx="100" cy="100" r="80" fill="none" stroke="oklch(0.82 0.16 65)" strokeWidth="0.2" opacity="0.4" />
    </motion.svg>
  );
}
