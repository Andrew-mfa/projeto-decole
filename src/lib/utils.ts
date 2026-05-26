import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWeight(weight: number): string {
  return `${weight.toFixed(1)} kg`;
}

export function formatBMI(bmi: number): { value: string; label: string; color: string } {
  const value = bmi.toFixed(1);
  if (bmi < 18.5) return { value, label: "Abaixo do peso", color: "text-blue-500" };
  if (bmi < 25) return { value, label: "Peso normal", color: "text-green-500" };
  if (bmi < 30) return { value, label: "Sobrepeso", color: "text-yellow-500" };
  if (bmi < 35) return { value, label: "Obesidade I", color: "text-orange-500" };
  return { value, label: "Obesidade II/III", color: "text-red-500" };
}

export function calculateBMI(weight: number, height: number): number {
  const heightM = height / 100;
  return weight / (heightM * heightM);
}

export function calculateProgress(current: number, goal: number, start: number): number {
  if (start === goal) return 100;
  return Math.min(100, Math.max(0, ((start - current) / (start - goal)) * 100));
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function formatShortDate(date: string | Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
  }).format(new Date(date));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function getLevelFromXP(xp: number): { level: number; label: string; nextLevelXP: number; progress: number } {
  const levels = [
    { min: 0, max: 100, label: "Iniciante" },
    { min: 100, max: 300, label: "Determinada" },
    { min: 300, max: 600, label: "Focada" },
    { min: 600, max: 1000, label: "Guerreira" },
    { min: 1000, max: 1500, label: "Campeã" },
    { min: 1500, max: 2500, label: "Elite" },
    { min: 2500, max: Infinity, label: "Lendária" },
  ];

  let level = 1;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].min) {
      level = i + 1;
    }
  }

  const currentLevel = levels[level - 1];
  const nextLevel = levels[Math.min(level, levels.length - 1)];
  const progress = currentLevel.max === Infinity
    ? 100
    : ((xp - currentLevel.min) / (currentLevel.max - currentLevel.min)) * 100;

  return {
    level,
    label: currentLevel.label,
    nextLevelXP: nextLevel.max === Infinity ? currentLevel.max : nextLevel.max,
    progress: Math.min(100, progress),
  };
}

export function getMotivationalMessage(streak: number): string {
  if (streak === 0) return "Comece hoje sua transformação! 💪";
  if (streak === 1) return "Primeiro dia de uma jornada incrível! 🌟";
  if (streak < 7) return `${streak} dias consecutivos! Continue assim! 🔥`;
  if (streak < 14) return `Uma semana completa! Você é incrível! 🏆`;
  if (streak < 30) return `${streak} dias! Você está arrasando! 💎`;
  return `${streak} dias seguidos! Lendária! 👑`;
}

export function getMealEmoji(type: string): string {
  const emojis: Record<string, string> = {
    breakfast: "🌅",
    morning_snack: "🍎",
    lunch: "🥗",
    afternoon_snack: "🫐",
    dinner: "🌙",
  };
  return emojis[type] || "🍽️";
}

export function getMealLabel(type: string): string {
  const labels: Record<string, string> = {
    breakfast: "Café da Manhã",
    morning_snack: "Lanche da Manhã",
    lunch: "Almoço",
    afternoon_snack: "Lanche da Tarde",
    dinner: "Jantar",
  };
  return labels[type] || type;
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function generateAvatarColor(name: string): string {
  const colors = [
    "from-pink-400 to-rose-500",
    "from-violet-400 to-purple-500",
    "from-pink-400 to-violet-500",
    "from-rose-400 to-pink-500",
    "from-fuchsia-400 to-pink-500",
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export function daysUntilGoal(
  currentWeight: number,
  goalWeight: number,
  weeklyLoss: number = 0.5
): number {
  const totalLoss = currentWeight - goalWeight;
  if (totalLoss <= 0) return 0;
  return Math.ceil((totalLoss / weeklyLoss) * 7);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
