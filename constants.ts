// Visual mapping for tile values
export interface Theme {
  value: number;
  icon: string;
  label: string;
  colors: string; // Tailwind gradient classes
  textColor: string;
  shadow: string;
}

export const THEMES: Record<number, Theme> = {
  2: {
    value: 2,
    icon: "🌱",
    label: "Seed",
    colors: "from-emerald-100 to-emerald-200",
    textColor: "text-emerald-800",
    shadow: "shadow-emerald-200/50"
  },
  4: {
    value: 4,
    icon: "🌿",
    label: "Sprout",
    colors: "from-green-200 to-green-400",
    textColor: "text-green-900",
    shadow: "shadow-green-400/50"
  },
  8: {
    value: 8,
    icon: "🌳",
    label: "Tree",
    colors: "from-teal-400 to-teal-600",
    textColor: "text-white",
    shadow: "shadow-teal-500/50"
  },
  16: {
    value: 16,
    icon: "💧",
    label: "Water",
    colors: "from-cyan-400 to-blue-500",
    textColor: "text-white",
    shadow: "shadow-blue-400/50"
  },
  32: {
    value: 32,
    icon: "🌊",
    label: "Ocean",
    colors: "from-blue-500 to-indigo-600",
    textColor: "text-white",
    shadow: "shadow-indigo-500/50"
  },
  64: {
    value: 64,
    icon: "⚡",
    label: "Storm",
    colors: "from-yellow-300 to-amber-500",
    textColor: "text-amber-900",
    shadow: "shadow-amber-400/50"
  },
  128: {
    value: 128,
    icon: "🔥",
    label: "Fire",
    colors: "from-orange-400 to-red-500",
    textColor: "text-white",
    shadow: "shadow-red-500/50"
  },
  256: {
    value: 256,
    icon: "🌋",
    label: "Magma",
    colors: "from-red-600 to-rose-800",
    textColor: "text-white",
    shadow: "shadow-rose-600/50"
  },
  512: {
    value: 512,
    icon: "🌕",
    label: "Moon",
    colors: "from-slate-200 to-slate-400",
    textColor: "text-slate-800",
    shadow: "shadow-slate-400/50"
  },
  1024: {
    value: 1024,
    icon: "☀️",
    label: "Sun",
    colors: "from-amber-200 to-orange-400",
    textColor: "text-orange-900",
    shadow: "shadow-orange-400/50"
  },
  2048: {
    value: 2048,
    icon: "🌌",
    label: "Galaxy",
    colors: "from-violet-600 via-fuchsia-500 to-purple-800",
    textColor: "text-white",
    shadow: "shadow-purple-500/50"
  },
  4096: {
    value: 4096,
    icon: "🕳️",
    label: "Void",
    colors: "from-gray-800 to-black",
    textColor: "text-gray-200",
    shadow: "shadow-black/50"
  },
  8192: {
    value: 8192,
    icon: "✨",
    label: "Singularity",
    colors: "from-pink-500 via-red-500 to-yellow-500",
    textColor: "text-white",
    shadow: "shadow-pink-500/50"
  }
};

export const GRID_SIZE = 4;
