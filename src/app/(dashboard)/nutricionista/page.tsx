"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, FileText, Upload, Send, Search, ChevronRight,
  CheckCircle2, Clock, Eye, Download, Filter, Plus, Star
} from "lucide-react";
import { cn, formatDate, getInitials, generateAvatarColor } from "@/lib/utils";

const patients = [
  { id: "1", name: "Ana Clara B.", age: 28, weight: 77.8, goal: 68, days: 12, status: "active", plan: "premium", pending: true },
  { id: "2", name: "Juliana M.", age: 34, weight: 70, goal: 65, days: 45, status: "active", plan: "vip", pending: false },
  { id: "3", name: "Mariana T.", age: 26, weight: 85, goal: 72, days: 3, status: "new", plan: "premium", pending: true },
  { id: "4", name: "Patricia R.", age: 41, weight: 90, goal: 78, days: 1, status: "new", plan: "vip", pending: true },
  { id: "5", name: "Fernanda S.", age: 31, weight: 74, goal: 68, days: 30, status: "active", plan: "starter", pending: false },
  { id: "6", name: "Camila L.", age: 24, weight: 68, goal: 60, days: 60, status: "active", plan: "premium", pending: false },
];

export default function NutricionistaDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>("1");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [dietNote, setDietNote] = useState("");
  const [tab, setTab] = useState<"info" | "diet" | "history">("info");

  const filtered = patients.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || (filter === "pending" && p.pending) || (filter === "active" && p.status === "active") || (filter === "new" && p.status === "new");
    return matchSearch && matchFilter;
  });

  const patient = patients.find((p) => p.id === selectedPatient);
  const pendingCount = patients.filter((p) => p.pending).length;
  const newCount = patients.filter((p) => p.status === "new").length;

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          Área da <span className="text-gradient">Nutricionista</span>
        </h1>
        <p className="text-gray-500 text-sm">Gerencie seus pacientes, envie dietas e acompanhe a evolução.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total de pacientes", value: patients.length, icon: Users, color: "brand" },
          { label: "Novos (aguardando)", value: newCount, icon: Clock, color: "orange" },
          { label: "Dietas pendentes", value: pendingCount, icon: FileText, color: "violet" },
          { label: "Satisfação média", value: "4.9★", icon: Star, color: "gold" },
        ].map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="card-premium bg-white p-4">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mb-2",
              s.color === "brand" ? "bg-brand-50" :
              s.color === "orange" ? "bg-orange-50" :
              s.color === "violet" ? "bg-violet-50" : "bg-amber-50")}>
              <s.icon className={cn("w-5 h-5",
                s.color === "brand" ? "text-brand-500" :
                s.color === "orange" ? "text-orange-500" :
                s.color === "violet" ? "text-violet-500" : "text-amber-500")} />
            </div>
            <p className="font-display text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Main layout */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Patient list */}
        <div className="lg:col-span-2 card-premium bg-white p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar paciente..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100" />
            </div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-300">
              <option value="all">Todas</option>
              <option value="new">Novas</option>
              <option value="pending">Pendentes</option>
              <option value="active">Ativas</option>
            </select>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filtered.map((p) => {
              const avatarColor = generateAvatarColor(p.name);
              return (
                <button key={p.id} onClick={() => setSelectedPatient(p.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-2xl border-2 transition-all text-left",
                    selectedPatient === p.id ? "border-brand-300 bg-brand-50/50" : "border-transparent hover:bg-gray-50"
                  )}>
                  <div className={cn("w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold flex-shrink-0", avatarColor)}>
                    {getInitials(p.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                      {p.status === "new" && (
                        <span className="text-xs bg-orange-100 text-orange-600 font-bold rounded-full px-1.5 py-0.5 flex-shrink-0">Nova</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{p.weight}kg → {p.goal}kg · Dia {p.days}</p>
                  </div>
                  {p.pending && (
                    <div className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Patient detail */}
        <div className="lg:col-span-3 card-premium bg-white p-6">
          {patient ? (
            <>
              {/* Patient header */}
              <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
                <div className={cn("w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white text-lg font-bold", generateAvatarColor(patient.name))}>
                  {getInitials(patient.name)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-display font-bold text-xl text-gray-900">{patient.name}</h2>
                    <span className={cn("text-xs font-bold rounded-full px-2 py-0.5",
                      patient.plan === "vip" ? "bg-amber-50 text-amber-600" :
                      patient.plan === "premium" ? "bg-brand-50 text-brand-600" : "bg-gray-100 text-gray-600")}>
                      {patient.plan.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{patient.age} anos · {patient.weight} kg atual · Meta: {patient.goal} kg</p>
                </div>
                {patient.pending && (
                  <span className="flex items-center gap-1.5 text-xs font-bold text-orange-600 bg-orange-50 border border-orange-100 rounded-full px-3 py-1.5">
                    <Clock className="w-3.5 h-3.5" />Aguardando dieta
                  </span>
                )}
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1">
                {(["info", "diet", "history"] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)}
                    className={cn("flex-1 py-2 rounded-lg text-sm font-semibold transition-all",
                      tab === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}>
                    {t === "info" ? "Informações" : t === "diet" ? "Enviar Dieta" : "Histórico"}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              {tab === "info" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "IMC", value: (patient.weight / Math.pow(1.65, 2)).toFixed(1) },
                      { label: "A perder", value: `${patient.weight - patient.goal} kg` },
                      { label: "Dia no programa", value: patient.days },
                    ].map((s) => (
                      <div key={s.label} className="bg-brand-50/50 rounded-2xl p-3 text-center border border-brand-100/50">
                        <p className="font-bold text-gray-900">{s.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Formulário de Onboarding</p>
                    {[
                      ["Objetivo", "Emagrecer e ganhar disposição"],
                      ["Nível de atividade", "Levemente ativa"],
                      ["Restrições", "Sem lactose"],
                      ["Condições", "Hipotireoidismo"],
                      ["Medicamentos", "Levotiroxina 50mcg"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between text-sm">
                        <span className="text-gray-500">{k}</span>
                        <span className="font-medium text-gray-800">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "diet" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fase do cardápio</label>
                    <select className="input-premium">
                      <option>Fase 1 — Detox (dias 1-5)</option>
                      <option>Fase 2 — Reeducação (dias 6-10)</option>
                      <option>Fase 3 — Manutenção (dias 11-15)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Observações e orientações</label>
                    <textarea rows={4} value={dietNote} onChange={(e) => setDietNote(e.target.value)}
                      placeholder="Orientações especiais para este paciente..."
                      className="input-premium resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Anexar PDF do cardápio</label>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-brand-200 rounded-2xl p-6 cursor-pointer hover:border-brand-400 hover:bg-brand-50/30 transition-all">
                      <Upload className="w-8 h-8 text-brand-300 mb-2" />
                      <p className="text-sm font-medium text-gray-600">Clique para enviar o PDF</p>
                      <p className="text-xs text-gray-400 mt-1">PDF, até 10MB</p>
                      <input type="file" accept=".pdf" className="hidden" />
                    </label>
                  </div>
                  <button className="btn-primary w-full justify-center text-base py-4">
                    <Send className="w-4 h-4" />
                    Enviar dieta para a paciente
                  </button>
                </div>
              )}

              {tab === "history" && (
                <div className="space-y-3">
                  {[
                    { date: "2026-05-20", type: "Dieta Fase 1", note: "Fase detox enviada.", status: "sent" },
                    { date: "2026-05-25", type: "Dieta Fase 2", note: "Reeducação alimentar.", status: "sent" },
                  ].map((h, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-gray-50">
                      <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-brand-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{h.type}</p>
                        <p className="text-xs text-gray-500">{formatDate(h.date)} · {h.note}</p>
                      </div>
                      <button className="w-8 h-8 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                        <Download className="w-3.5 h-3.5 text-gray-400" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <Users className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-gray-400 font-medium">Selecione uma paciente</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
