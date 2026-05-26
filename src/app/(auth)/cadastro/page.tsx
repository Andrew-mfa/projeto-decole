"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Eye, EyeOff, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Lock, Mail, User, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const planFeatures = [
  "Cardápio de 21 dias pela nutricionista",
  "Orientação médica individualizada",
  "Dashboard de progresso com gráficos",
  "Gamificação completa (XP, streaks, conquistas)",
  "Comunidade exclusiva + desafios",
  "Suporte via WhatsApp",
  "Treinos em casa adaptados",
  "Garantia de 7 dias ou dinheiro de volta",
];

export default function CadastroPage() {
  const [step, setStep] = useState(1);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirmPassword: "",
  });

  const totalSteps = 3;

  async function handleSubmit() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    window.location.href = "/onboarding";
  }

  return (
    <div className="min-h-screen bg-gradient-hero flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 md:p-6 max-w-5xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900">
            Projeto <span className="text-gradient">Decole</span>
          </span>
        </Link>
        <p className="text-sm text-gray-500">
          Já tem conta?{" "}
          <Link href="/login" className="text-brand-600 font-semibold hover:text-brand-700">Entrar</Link>
        </p>
      </div>

      {/* Progress bar */}
      <div className="max-w-5xl mx-auto w-full px-4 md:px-6 mb-8">
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                i + 1 < step ? "bg-gradient-brand text-white shadow-brand" :
                i + 1 === step ? "bg-white border-2 border-brand-500 text-brand-600" :
                "bg-white border-2 border-gray-200 text-gray-400"
              )}>
                {i + 1 < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              {i < totalSteps - 1 && (
                <div className="flex-1 h-1 rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className="h-full bg-gradient-brand transition-all duration-500"
                    style={{ width: step > i + 1 ? "100%" : "0%" }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-1 px-1">
          {["Escolha seu plano", "Seus dados", "Confirmar"].map((label, i) => (
            <span key={label} className={cn("text-xs font-medium",
              i + 1 === step ? "text-brand-600" : "text-gray-400")}>
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-start justify-center px-4 pb-8">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {/* Step 1 — Plan overview */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card-premium bg-white p-8"
              >
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
                  Seu plano completo 🚀
                </h2>
                <p className="text-gray-500 text-sm mb-6">Acesso total com pagamento único. Sem mensalidade.</p>

                {/* Single plan card */}
                <div className="rounded-2xl border-2 border-brand-400 bg-gradient-to-br from-brand-50 to-violet-50 p-6 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="inline-block text-xs font-bold bg-gradient-brand text-white rounded-full px-3 py-1 mb-2">
                        Acesso Completo
                      </span>
                      <h3 className="font-display text-xl font-bold text-gray-900">Projeto Decole</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400 line-through">R$ 297,00</p>
                      <p className="font-display text-3xl font-black text-gray-900">R$ 197</p>
                      <p className="text-xs text-brand-600 font-semibold">pagamento único</p>
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 gap-2">
                    {planFeatures.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="btn-primary w-full justify-center text-base py-4"
                >
                  Quero Decolar
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Step 2 — Personal data */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card-premium bg-white p-8"
              >
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
                  Seus dados 💜
                </h2>
                <p className="text-gray-500 text-sm mb-6">Crie sua conta para começar a transformação.</p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome completo</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        placeholder="Seu nome"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="input-premium pl-11"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">E-mail</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        required
                        placeholder="seu@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input-premium pl-11"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">WhatsApp</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="input-premium pl-11"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Senha</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="Mínimo 8 caracteres"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="input-premium pl-11 pr-11"
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirmar senha</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="password"
                        required
                        placeholder="Repita a senha"
                        value={form.confirmPassword}
                        onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                        className="input-premium pl-11"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center">
                    <ArrowLeft className="w-4 h-4" /> Voltar
                  </button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-1 justify-center">
                    Continuar <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Confirm */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card-premium bg-white p-8"
              >
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
                  Confirmar e pagar 🚀
                </h2>
                <p className="text-gray-500 text-sm mb-6">Revise seu pedido e finalize o pagamento.</p>

                {/* Order summary */}
                <div className="bg-gradient-to-br from-brand-50 to-violet-50 rounded-2xl p-5 border border-brand-100 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3 text-sm">Resumo do pedido</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Projeto Decole — Acesso Completo</span>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 line-through">R$ 297,00</p>
                      <p className="font-bold text-gray-900">R$ 197,00</p>
                    </div>
                  </div>
                  {form.name && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Nome</span>
                      <span className="text-sm font-medium text-gray-800">{form.name}</span>
                    </div>
                  )}
                  <div className="mt-3 pt-3 border-t border-brand-100 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-gray-600 font-medium">7 dias de garantia total incluída</span>
                  </div>
                </div>

                {/* Payment methods */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Método de pagamento</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: "Hotmart", emoji: "🔥" },
                      { name: "Stripe", emoji: "💳" },
                      { name: "PIX", emoji: "⚡" },
                    ].map((m) => (
                      <button key={m.name}
                        className="border-2 border-gray-200 rounded-xl p-3 text-center hover:border-brand-400 transition-all text-sm font-medium text-gray-700">
                        <div className="text-xl mb-1">{m.emoji}</div>
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-shrink-0 px-4 justify-center">
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className={cn("btn-primary flex-1 justify-center text-base py-4", loading && "opacity-70")}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processando...
                      </div>
                    ) : (
                      <>🔒 Finalizar Compra</>
                    )}
                  </button>
                </div>

                <p className="text-center text-xs text-gray-400 mt-4">
                  Pagamento 100% seguro com SSL. Seus dados estão protegidos.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
