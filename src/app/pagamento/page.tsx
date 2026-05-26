"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Shield,
  Lock,
  Sparkles,
  ArrowRight,
  Star,
  Clock,
  Users,
} from "lucide-react";

const KIWIFY_URL = process.env.NEXT_PUBLIC_KIWIFY_CHECKOUT_URL || "#";
const CAKTO_URL = process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_URL || "#";

const included = [
  "Cardápio de 21 dias pela nutricionista",
  "Orientação médica individualizada (Dra. Francinne)",
  "Dashboard de progresso com gráficos",
  "Gamificação completa (XP, streaks, conquistas)",
  "Treinos em casa adaptados ao seu nível",
  "Comunidade exclusiva + desafios semanais",
  "Suporte via WhatsApp durante os 21 dias",
  "Garantia total de 7 dias ou dinheiro de volta",
];

function redirect(url: string, label: string) {
  if (url === "#" || !url.startsWith("http")) {
    alert(`Link ${label} ainda não configurado.`);
    return;
  }
  window.location.href = url;
}

export default function PagamentoPage() {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-4 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900">
            Projeto <span className="text-gradient">Decole</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Lock className="w-4 h-4 text-brand-600" />
          Pagamento 100% seguro
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* LEFT — Product summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Trio photo */}
            <div className="relative rounded-3xl overflow-hidden mb-6 shadow-premium border-2 border-white/80">
              <Image
                src="/team/trio.jpg"
                alt="Equipe Projeto Decole"
                width={600}
                height={400}
                className="w-full object-cover object-top max-h-56"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white/80 text-xs mb-0.5">A equipe do</p>
                <p className="text-white font-display font-bold text-lg">Projeto Decole</p>
              </div>
            </div>

            <h1 className="font-display text-2xl font-bold text-gray-900 mb-2">
              Programa de 21 dias com{" "}
              <span className="text-gradient">orientação médica e nutricional</span>
            </h1>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Sem dietas restritivas. Sem sofrimento. Com cardápio saboroso, suporte de verdade e resultados visíveis nos primeiros dias.
            </p>

            {/* What's included */}
            <div className="card-premium p-5 mb-5">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4">O que está incluído</p>
              <ul className="space-y-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-brand-600" />
                <span>+3.000 alunos</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span>4.9 de avaliação</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-brand-600" />
                <span>Acesso imediato</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Checkout card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:sticky lg:top-8"
          >
            <div className="card-premium p-7">
              {/* Price */}
              <div className="text-center mb-6 pb-6 border-b border-gray-100">
                <span className="inline-block text-xs font-bold bg-brand-700 text-white rounded-full px-3 py-1 mb-3">
                  Oferta especial
                </span>
                <p className="text-sm text-gray-400 line-through mb-1">De R$ 297,00</p>
                <div className="flex items-end justify-center gap-1 mb-1">
                  <span className="text-gray-500 font-semibold text-lg self-start mt-2">R$</span>
                  <span className="font-display text-6xl font-black text-gray-900 leading-none">197</span>
                  <span className="text-gray-500 font-semibold text-lg self-end mb-1">,00</span>
                </div>
                <p className="text-sm text-brand-700 font-semibold">Pagamento único · sem mensalidade</p>
              </div>

              {/* CTA buttons */}
              <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Escolha onde pagar
              </p>

              <div className="flex flex-col gap-3 mb-4">
                <button
                  onClick={() => redirect(KIWIFY_URL, "Kiwify")}
                  className="btn-primary w-full justify-center text-base py-4"
                >
                  <Lock className="w-4 h-4" />
                  Pagar via Kiwify
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => redirect(CAKTO_URL, "Cakto")}
                  className="btn-secondary w-full justify-center text-base py-4"
                >
                  <Lock className="w-4 h-4" />
                  Pagar via Cakto
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-center text-xs text-gray-400 mb-6">
                Você será redirecionado para o checkout seguro
              </p>

              {/* Trust badges */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-2xl border border-green-100">
                  <Shield className="w-8 h-8 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">Garantia de 7 dias</p>
                    <p className="text-xs text-gray-500">Não gostou? Devolvemos 100% do valor. Sem perguntas.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-brand-50 rounded-2xl border border-brand-100">
                  <Lock className="w-8 h-8 text-brand-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">Compra 100% segura</p>
                    <p className="text-xs text-gray-500">Criptografia SSL · Dados protegidos</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-2xl border border-blue-100">
                  <Clock className="w-8 h-8 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">Acesso imediato</p>
                    <p className="text-xs text-gray-500">Após o pagamento, acesso liberado na hora</p>
                  </div>
                </div>
              </div>

              {/* Testimonial snippet */}
              <div className="mt-5 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex text-yellow-400 text-sm mb-1.5">★★★★★</div>
                <p className="text-xs text-gray-600 italic leading-relaxed">
                  "Os 15 dias tomando injeção emagrecedora eu perdi menos do que perdi no Projeto Decole."
                </p>
                <p className="text-xs text-gray-400 mt-1.5 font-medium">— Aluna do Projeto</p>
              </div>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
