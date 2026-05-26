"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Stethoscope, FileText, Upload, Send, Search, Activity,
  Download, AlertTriangle, CheckCircle2, Clock, Eye, TrendingDown
} from "lucide-react";
import { cn, getInitials, generateAvatarColor, formatDate, formatBMI } from "@/lib/utils";

const patients = [
  { id: "1", name: "Ana Clara B.", age: 28, weight: 77.8, height: 165, conditions: ["Hipotireoidismo"], medications: ["Levotiroxina 50mcg"], days: 12, alerts: 1 },
  { id: "2", name: "Juliana M.", age: 34, weight: 70, height: 160, conditions: ["Nenhuma"], medications: ["Nenhum"], days: 45, alerts: 0 },
  { id: "3", name: "Mariana T.", age: 26, weight: 85, height: 168, conditions: ["PCOS", "Resistência à insulina"], medications: ["Metformina 500mg"], days: 3, alerts: 2 },
  { id: "4", name: "Patricia R.", age: 41, weight: 90, height: 162, conditions: ["Hipertensão"], medications: ["Losartana 50mg"], days: 1, alerts: 1 },
];

export default function MedicaDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>("1");
  const [examNote, setExamNote] = useState("");
  const [tab, setTab] = useState<"evaluation" | "exams" | "evolution">("evaluation");
  const [search, setSearch] = useState("");

  const patient = patients.find((p) => p.id === selectedPatient);
  const bmiInfo = patient ? formatBMI(patient.weight / Math.pow(patient.height / 100, 2)) : null;

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          Área <span className="text-gradient">Médica</span>
        </h1>
        <p className="text-gray-500 text-sm">Gerencie avaliações, exames e acompanhe a evolução clínica das pacientes.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total de pacientes", value: patients.length, icon: Stethoscope, color: "brand" },
          { label: "Alertas clínicos", value: patients.reduce((s, p) => s + p.alerts, 0), icon: AlertTriangle, color: "orange" },
          { label: "Exames pendentes", value: 3, icon: FileText, color: "violet" },
          { label: "Média de perda", value: "-5.8 kg", icon: TrendingDown, color: "green" },
        ].map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="card-premium bg-white p-4">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mb-2",
              s.color === "brand" ? "bg-brand-50" : s.color === "orange" ? "bg-orange-50" :
              s.color === "violet" ? "bg-violet-50" : "bg-green-50")}>
              <s.icon className={cn("w-5 h-5",
                s.color === "brand" ? "text-brand-500" : s.color === "orange" ? "text-orange-500" :
                s.color === "violet" ? "text-violet-500" : "text-green-500")} />
            </div>
            <p className="font-display text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Patient list */}
        <div className="lg:col-span-2 card-premium bg-white p-4">
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar paciente..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100" />
            </div>
          </div>

          <div className="space-y-2">
            {patients.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).map((p) => {
              const bmi = p.weight / Math.pow(p.height / 100, 2);
              const bmiData = formatBMI(bmi);
              return (
                <button key={p.id} onClick={() => setSelectedPatient(p.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-2xl border-2 transition-all text-left",
                    selectedPatient === p.id ? "border-brand-300 bg-brand-50/50" : "border-transparent hover:bg-gray-50"
                  )}>
                  <div className={cn("w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold flex-shrink-0", generateAvatarColor(p.name))}>
                    {getInitials(p.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                    <p className="text-xs text-gray-500">IMC: {bmi.toFixed(1)} · {bmiData.label}</p>
                  </div>
                  {p.alerts > 0 && (
                    <div className="flex items-center gap-1 bg-red-50 border border-red-100 rounded-full px-2 py-0.5 flex-shrink-0">
                      <AlertTriangle className="w-3 h-3 text-red-500" />
                      <span className="text-xs font-bold text-red-600">{p.alerts}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Patient detail */}
        <div className="lg:col-span-3 card-premium bg-white p-6">
          {patient && bmiInfo ? (
            <>
              {/* Header */}
              <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
                <div className={cn("w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white text-lg font-bold", generateAvatarColor(patient.name))}>
                  {getInitials(patient.name)}
                </div>
                <div className="flex-1">
                  <h2 className="font-display font-bold text-xl text-gray-900 mb-0.5">{patient.name}</h2>
                  <p className="text-sm text-gray-500">{patient.age} anos · {patient.height} cm · {patient.weight} kg</p>
                </div>
                <div className={cn("text-center px-4 py-2 rounded-2xl", bmiInfo.value > "24.9" ? "bg-yellow-50" : "bg-green-50")}>
                  <p className={cn("font-bold text-lg", bmiInfo.color)}>{bmiInfo.value}</p>
                  <p className="text-xs text-gray-500">{bmiInfo.label}</p>
                </div>
              </div>

              {/* Alerts */}
              {patient.alerts > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-2xl p-3 mb-5 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-red-700">Atenção médica necessária</p>
                    <p className="text-xs text-red-600">Esta paciente possui condições que requerem monitoramento especial.</p>
                  </div>
                </div>
              )}

              {/* Tabs */}
              <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1">
                {(["evaluation", "exams", "evolution"] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)}
                    className={cn("flex-1 py-2 rounded-lg text-xs font-semibold transition-all",
                      tab === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500")}>
                    {t === "evaluation" ? "Avaliação" : t === "exams" ? "Exames" : "Evolução"}
                  </button>
                ))}
              </div>

              {tab === "evaluation" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "IMC", value: bmiInfo.value, color: bmiInfo.color },
                      { label: "Peso ideal", value: `${(22 * Math.pow(patient.height / 100, 2)).toFixed(0)} kg`, color: "text-green-600" },
                      { label: "A perder", value: `${(patient.weight - 22 * Math.pow(patient.height / 100, 2)).toFixed(0)} kg`, color: "text-brand-600" },
                      { label: "Dias no programa", value: patient.days, color: "text-gray-900" },
                    ].map((s) => (
                      <div key={s.label} className="bg-gray-50 rounded-2xl p-3 text-center border border-gray-100">
                        <p className={cn("font-bold", s.color)}>{s.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Condições de Saúde</p>
                    <div className="flex flex-wrap gap-1.5">
                      {patient.conditions.map((c) => (
                        <span key={c} className={cn("text-xs font-medium rounded-full px-3 py-1",
                          c === "Nenhuma" ? "bg-green-50 text-green-600 border border-green-100" : "bg-red-50 text-red-600 border border-red-100")}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Medicamentos</p>
                    <div className="flex flex-wrap gap-1.5">
                      {patient.medications.map((m) => (
                        <span key={m} className="text-xs font-medium bg-violet-50 text-violet-600 border border-violet-100 rounded-full px-3 py-1">{m}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Observações médicas</label>
                    <textarea rows={3} value={examNote} onChange={(e) => setExamNote(e.target.value)}
                      placeholder="Anotações clínicas, recomendações especiais..."
                      className="input-premium resize-none" />
                  </div>
                  <button className="btn-primary w-full justify-center text-sm py-3">
                    <Send className="w-4 h-4" /> Salvar avaliação
                  </button>
                </div>
              )}

              {tab === "exams" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Enviar resultado de exame</label>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-brand-200 rounded-2xl p-6 cursor-pointer hover:border-brand-400 hover:bg-brand-50/30 transition-all">
                      <Upload className="w-8 h-8 text-brand-300 mb-2" />
                      <p className="text-sm font-medium text-gray-600">Enviar laudo / resultado</p>
                      <p className="text-xs text-gray-400 mt-1">PDF ou imagem, até 10MB</p>
                      <input type="file" accept=".pdf,.jpg,.png" className="hidden" />
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Orientações sobre o exame</label>
                    <textarea rows={3} placeholder="Explicação dos resultados para a paciente..."
                      className="input-premium resize-none" />
                  </div>
                  <button className="btn-primary w-full justify-center text-sm py-3">
                    <Send className="w-4 h-4" /> Enviar exame à paciente
                  </button>

                  {/* Exam history */}
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Histórico de exames</p>
                    {[
                      { name: "Hemograma completo", date: "2026-05-10", status: "sent" },
                      { name: "TSH / T4L", date: "2026-05-10", status: "sent" },
                    ].map((e, i) => (
                      <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-100 hover:bg-gray-50 transition-all">
                        <FileText className="w-4 h-4 text-brand-400 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">{e.name}</p>
                          <p className="text-xs text-gray-400">{formatDate(e.date)}</p>
                        </div>
                        <button className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                          <Download className="w-3 h-3 text-gray-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "evolution" && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-700">Perda de peso total</p>
                      <span className="text-green-600 font-bold">-4.2 kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-gray-700">% do objetivo atingido</p>
                      <span className="text-brand-600 font-bold">46%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {[
                      { date: "2026-05-14", weight: 82, note: "Peso inicial" },
                      { date: "2026-05-20", weight: 80.2, note: "Boa adesão ao plano" },
                      { date: "2026-05-26", weight: 77.8, note: "Excelente progresso!" },
                    ].map((entry, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100">
                        <div className="w-2 h-2 rounded-full bg-brand-400 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900">{entry.weight} kg</p>
                          <p className="text-xs text-gray-400">{formatDate(entry.date)} · {entry.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <Stethoscope className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-gray-400 font-medium">Selecione uma paciente para ver detalhes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
