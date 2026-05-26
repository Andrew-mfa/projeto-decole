"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Flame, Droplets, Apple, Dumbbell, Trophy, TrendingDown,
  TrendingUp, Target, CheckCircle2, Plus, ChevronRight,
  Star, Zap, Heart, BarChart2
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area
} from "recharts";
import { cn, getGreeting, formatWeight, getLevelFromXP, getMotivationalMessage } from "@/lib/utils";

/* ── Mock data ── */
const weightData = [
  { date: "01/05", weight: 82 },
  { date: "05/05", weight: 81.2 },
  { date: "10/05", weight: 80.5 },
  { date: "15/05", weight: 79.8 },
  { date: "20/05", weight: 79 },
  { date: "25/05", weight: 78.3 },
  { date: "26/05", weight: 77.8 },
];

const meals = [
  { type: "breakfast", label: "Café da Manhã", time: "07:30", kcal: 320, completed: true },
  { type: "morning_snack", label: "Lanche Manhã", time: "10:00", kcal: 150, completed: true },
  { type: "lunch", label: "Almoço", time: "12:30", kcal: 450, completed: false },
  { type: "afternoon_snack", label: "Lanche Tarde", time: "15:30", kcal: 200, completed: false },
  { type: "dinner", label: "Jantar", time: "19:00", kcal: 380, completed: false },
];

const achievements = [
  { icon: "🔥", title: "7 Dias Seguidos", desc: "Streak de uma semana!", earned: true, color: "text-orange-500 bg-orange-50" },
  { icon: "💧", title: "Hidratada", desc: "2L de água em 5 dias", earned: true, color: "text-blue-500 bg-blue-50" },
  { icon: "🏋️", title: "Guerreira", desc: "10 treinos completos", earned: false, color: "text-violet-500 bg-violet-50" },
  { icon: "⚖️", title: "-5 kg", desc: "Perdeu 5 kg!", earned: false, color: "text-brand-500 bg-brand-50" },
];

/* ── Components ── */
function StatCard({
  icon: Icon, title, value, subtitle, trend, color = "brand",
}: {
  icon: React.ElementType; title: string; value: string; subtitle?: string;
  trend?: { value: string; positive: boolean }; color?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium bg-white p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center",
          color === "brand" ? "bg-brand-50" :
          color === "violet" ? "bg-violet-50" :
          color === "orange" ? "bg-orange-50" :
          color === "blue" ? "bg-blue-50" : "bg-green-50"
        )}>
          <Icon className={cn("w-5 h-5",
            color === "brand" ? "text-brand-500" :
            color === "violet" ? "text-violet-500" :
            color === "orange" ? "text-orange-500" :
            color === "blue" ? "text-blue-500" : "text-green-500"
          )} />
        </div>
        {trend && (
          <div className={cn("flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5",
            trend.positive ? "text-green-600 bg-green-50" : "text-red-500 bg-red-50"
          )}>
            {trend.positive ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
            {trend.value}
          </div>
        )}
      </div>
      <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
      <p className="font-display text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
    </motion.div>
  );
}

function CircularProgress({ value, max, size = 100, label }: {
  value: number; max: number; size?: number; label: string;
}) {
  const percentage = Math.min(100, (value / max) * 100);
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke="rgba(236,72,153,0.1)" strokeWidth="8" />
          <circle cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="url(#progress-gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s ease" }}
          />
          <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-bold text-gray-900" style={{ fontSize: size * 0.16 }}>
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
      <p className="text-xs text-gray-500 font-medium text-center">{label}</p>
    </div>
  );
}

/* ── Main Dashboard ── */
export default function DashboardPage() {
  const [waterGlasses, setWaterGlasses] = useState(4);
  const totalWaterGlasses = 8;
  const xp = 680;
  const level = getLevelFromXP(xp);
  const streak = 12;

  const caloriesConsumed = 470;
  const caloriesGoal = 1500;

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-gray-500 text-sm font-medium">{getGreeting()}, Ana Clara! 👋</p>
              <div className="flex items-center gap-1 bg-orange-50 border border-orange-100 rounded-full px-2 py-0.5">
                <Flame className="w-3 h-3 text-orange-500 streak-fire" />
                <span className="text-xs font-bold text-orange-600">{streak} dias</span>
              </div>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
              Seu painel de <span className="text-gradient">transformação</span>
            </h1>
            <p className="text-sm text-brand-600 font-medium mt-1">{getMotivationalMessage(streak)}</p>
          </div>

          {/* Level card */}
          <div className="flex items-center gap-3 bg-gradient-to-r from-brand-50 to-violet-50 border border-brand-100 rounded-2xl px-4 py-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Nível {level.level} · {level.label}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-brand rounded-full transition-all duration-1000"
                    style={{ width: `${level.progress}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-brand-600">{xp} XP</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={BarChart2} title="Peso Atual" value="77.8 kg"
          trend={{ value: "-4.2 kg", positive: true }} color="brand"
          subtitle="Meta: 74 kg"
        />
        <StatCard
          icon={Target} title="Meta" value="74 kg"
          subtitle={`${Math.round(((82 - 77.8) / (82 - 74)) * 100)}% concluída`}
          color="violet"
        />
        <StatCard
          icon={Flame} title="Streak" value={`${streak} dias`}
          subtitle="Recorde: 12 dias" color="orange"
        />
        <StatCard
          icon={Trophy} title="Conquistas" value="7 / 15"
          subtitle="Keep going! 🏆" color="violet"
        />
      </div>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weight Chart — col span 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 card-premium bg-white p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display font-bold text-gray-900 text-lg">Histórico de Peso</h2>
              <p className="text-xs text-gray-500 mt-0.5">Últimos 30 dias</p>
            </div>
            <div className="flex items-center gap-1.5 bg-green-50 text-green-600 rounded-full px-3 py-1 border border-green-100">
              <TrendingDown className="w-3.5 h-3.5" />
              <span className="text-xs font-bold">-4.2 kg</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weightData}>
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis domain={[74, 84]} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={35} />
              <Tooltip
                contentStyle={{ background: "white", border: "1px solid rgba(236,72,153,0.15)", borderRadius: 12, fontSize: 12 }}
                formatter={(value: number) => [`${value} kg`, "Peso"]}
              />
              <Area type="monotone" dataKey="weight" stroke="#ec4899" strokeWidth={2.5}
                fill="url(#weightGrad)" dot={{ fill: "#ec4899", r: 4 }} activeDot={{ r: 6, fill: "#ec4899" }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Daily rings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="card-premium bg-white p-6"
        >
          <h2 className="font-display font-bold text-gray-900 text-lg mb-5">Hoje</h2>
          <div className="flex justify-around mb-6">
            <CircularProgress value={caloriesConsumed} max={caloriesGoal} size={90} label="Calorias" />
            <CircularProgress value={waterGlasses} max={totalWaterGlasses} size={90} label="Água" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Calorias</span>
              <span className="font-semibold text-gray-900">{caloriesConsumed} / {caloriesGoal} kcal</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Água</span>
              <span className="font-semibold text-gray-900">{waterGlasses * 250}ml / 2L</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Treino</span>
              <span className="font-semibold text-green-600">Concluído ✓</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Second row */}
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Today's meals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 card-premium bg-white p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-gray-900 text-lg">Refeições de Hoje</h2>
            <button className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
              Ver cardápio <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {meals.map((meal, i) => (
              <motion.div
                key={meal.type}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-2xl border transition-all",
                  meal.completed
                    ? "bg-green-50/50 border-green-100"
                    : "bg-white border-gray-100 hover:border-brand-100"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0",
                  meal.completed ? "bg-green-100" : "bg-brand-50"
                )}>
                  {meal.type === "breakfast" ? "🌅" :
                   meal.type === "morning_snack" ? "🍎" :
                   meal.type === "lunch" ? "🥗" :
                   meal.type === "afternoon_snack" ? "🫐" : "🌙"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-sm font-semibold", meal.completed ? "text-gray-500 line-through" : "text-gray-900")}>
                    {meal.label}
                  </p>
                  <p className="text-xs text-gray-400">{meal.time} · {meal.kcal} kcal</p>
                </div>
                <button className={cn(
                  "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0",
                  meal.completed
                    ? "bg-green-500 border-green-500"
                    : "border-gray-200 hover:border-brand-400"
                )}>
                  {meal.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Water tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="card-premium bg-white p-6"
        >
          <h2 className="font-display font-bold text-gray-900 text-lg mb-2">💧 Hidratação</h2>
          <p className="text-xs text-gray-500 mb-5">{waterGlasses * 250}ml de 2.000ml</p>

          {/* Glasses grid */}
          <div className="grid grid-cols-4 gap-2 mb-6">
            {Array.from({ length: totalWaterGlasses }).map((_, i) => (
              <button
                key={i}
                onClick={() => setWaterGlasses(i < waterGlasses ? i : i + 1)}
                className={cn(
                  "aspect-square rounded-xl flex items-center justify-center text-xl transition-all",
                  i < waterGlasses
                    ? "bg-blue-100 border-2 border-blue-200 shadow-sm"
                    : "bg-gray-50 border-2 border-gray-100 hover:border-blue-200"
                )}
              >
                {i < waterGlasses ? "💧" : "🫙"}
              </button>
            ))}
          </div>

          {/* Progress */}
          <div className="w-full bg-blue-50 rounded-full h-2.5 mb-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${(waterGlasses / totalWaterGlasses) * 100}%` }}
            />
          </div>

          <button className="btn-primary w-full justify-center text-sm py-2.5">
            <Plus className="w-4 h-4" /> Adicionar copo
          </button>
        </motion.div>
      </div>

      {/* Achievements row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 card-premium bg-white p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-gray-900 text-lg">Conquistas Recentes</h2>
          <button className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            Ver todas <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement, i) => (
            <div
              key={achievement.title}
              className={cn(
                "p-4 rounded-2xl border text-center transition-all",
                achievement.earned
                  ? "bg-gradient-to-br from-brand-50 to-violet-50 border-brand-100 shadow-sm"
                  : "bg-gray-50 border-gray-100 opacity-60 grayscale"
              )}
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <p className="text-sm font-bold text-gray-900 mb-0.5">{achievement.title}</p>
              <p className="text-xs text-gray-500">{achievement.desc}</p>
              {achievement.earned && (
                <div className="badge-achievement mt-2 inline-block">Conquistada!</div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
