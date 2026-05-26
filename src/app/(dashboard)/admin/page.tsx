"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, DollarSign, TrendingUp, TrendingDown, BarChart2,
  UserPlus, Crown, Star, Shield, Settings, Download,
  Filter, Search, ArrowUpRight, CreditCard, Activity
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from "recharts";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

const revenueData = [
  { month: "Jan", revenue: 18500, users: 74 },
  { month: "Fev", revenue: 22000, users: 88 },
  { month: "Mar", revenue: 26500, users: 106 },
  { month: "Abr", revenue: 31000, users: 124 },
  { month: "Mai", revenue: 38500, users: 154 },
  { month: "Jun", revenue: 42000, users: 168 },
];

const planDistribution = [
  { name: "Premium", value: 65, color: "#ec4899" },
  { name: "VIP", value: 20, color: "#8b5cf6" },
  { name: "Starter", value: 15, color: "#f59e0b" },
];

const recentUsers = [
  { name: "Patricia R.", plan: "vip", date: "2026-05-25", amount: 497, status: "active" },
  { name: "Mariana T.", plan: "premium", date: "2026-05-24", amount: 249, status: "active" },
  { name: "Carla M.", plan: "premium", date: "2026-05-23", amount: 249, status: "active" },
  { name: "Sofia A.", plan: "starter", date: "2026-05-22", amount: 97, status: "active" },
  { name: "Bianca L.", plan: "vip", date: "2026-05-21", amount: 497, status: "churned" },
];

export default function AdminDashboard() {
  const [period, setPeriod] = useState("30d");

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-1">
              Painel <span className="text-gradient">Administrativo</span>
            </h1>
            <p className="text-gray-500 text-sm">Visão completa da plataforma · Atualizado agora</p>
          </div>
          <div className="flex items-center gap-2">
            {["7d", "30d", "90d", "1y"].map((p) => (
              <button key={p} onClick={() => setPeriod(p)}
                className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                  period === p ? "bg-brand-500 text-white shadow-brand" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                {p}
              </button>
            ))}
            <button className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50">
              <Download className="w-4 h-4" /> Exportar
            </button>
          </div>
        </div>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Receita Mensal", value: formatCurrency(42000),
            change: "+18%", positive: true, icon: DollarSign, color: "brand",
            sub: "vs. mês anterior"
          },
          {
            label: "Usuárias Ativas", value: "3.247",
            change: "+154", positive: true, icon: Users, color: "violet",
            sub: "novas este mês"
          },
          {
            label: "Taxa de Churn", value: "2.3%",
            change: "-0.5%", positive: true, icon: TrendingDown, color: "green",
            sub: "este mês"
          },
          {
            label: "Satisfação", value: "4.9/5",
            change: "+0.1", positive: true, icon: Star, color: "amber",
            sub: "média de avaliações"
          },
        ].map((kpi, i) => (
          <motion.div key={kpi.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="card-premium bg-white p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center",
                kpi.color === "brand" ? "bg-brand-50" : kpi.color === "violet" ? "bg-violet-50" :
                kpi.color === "green" ? "bg-green-50" : "bg-amber-50")}>
                <kpi.icon className={cn("w-5 h-5",
                  kpi.color === "brand" ? "text-brand-500" : kpi.color === "violet" ? "text-violet-500" :
                  kpi.color === "green" ? "text-green-500" : "text-amber-500")} />
              </div>
              <div className={cn("flex items-center gap-1 text-xs font-bold rounded-full px-2 py-0.5",
                kpi.positive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600")}>
                <ArrowUpRight className="w-3 h-3" /> {kpi.change}
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-gray-900 mb-0.5">{kpi.value}</p>
            <p className="text-xs text-gray-500">{kpi.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 card-premium bg-white p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display font-bold text-gray-900 text-lg">Receita & Crescimento</h2>
              <p className="text-xs text-gray-500">Últimos 6 meses</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />Receita
              <div className="w-2.5 h-2.5 rounded-full bg-violet-400" />Usuárias
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={60}
                tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip contentStyle={{ background: "white", border: "1px solid rgba(236,72,153,0.15)", borderRadius: 12, fontSize: 12 }} />
              <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#ec4899" strokeWidth={2.5}
                fill="url(#revGrad)" dot={false} />
              <Area yAxisId="right" type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2}
                fill="transparent" dot={false} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Plan distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="card-premium bg-white p-6">
          <h2 className="font-display font-bold text-gray-900 text-lg mb-1">Distribuição de Planos</h2>
          <p className="text-xs text-gray-500 mb-4">Por número de assinantes</p>
          <div className="flex justify-center mb-4">
            <PieChart width={160} height={160}>
              <Pie data={planDistribution} cx={75} cy={75} innerRadius={50} outerRadius={75}
                paddingAngle={4} dataKey="value" strokeWidth={0}>
                {planDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </div>
          <div className="space-y-2">
            {planDistribution.map((p) => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                  <span className="text-sm font-medium text-gray-700">{p.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{p.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent users table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="card-premium bg-white p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-gray-900 text-lg">Usuárias Recentes</h2>
          <button className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            Ver todas <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                {["Usuária", "Plano", "Data", "Valor", "Status"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3 first:pl-0 last:pr-0 px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentUsers.map((user, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 pl-0 pr-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                        {user.name[0]}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className={cn("text-xs font-bold rounded-full px-2 py-0.5",
                      user.plan === "vip" ? "bg-amber-50 text-amber-600" :
                      user.plan === "premium" ? "bg-brand-50 text-brand-600" : "bg-gray-100 text-gray-600")}>
                      {user.plan.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-sm text-gray-500">{formatDate(user.date)}</td>
                  <td className="py-3 px-2 text-sm font-semibold text-gray-900">{formatCurrency(user.amount)}</td>
                  <td className="py-3 px-2">
                    <span className={cn("flex items-center gap-1 text-xs font-semibold rounded-full w-fit px-2 py-0.5",
                      user.status === "active" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500")}>
                      <div className={cn("w-1.5 h-1.5 rounded-full", user.status === "active" ? "bg-green-500" : "bg-red-500")} />
                      {user.status === "active" ? "Ativa" : "Cancelou"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
