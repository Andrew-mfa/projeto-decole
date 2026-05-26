"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2, Star, ArrowRight, ChevronDown, Play,
  Shield, Zap, Heart, Trophy, Users, MessageCircle,
  Apple, Dumbbell, Droplets, BarChart2, Lock,
  Instagram, Youtube, Sparkles, Crown, Flame
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────────────────────
   NAVBAR
────────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-brand-100"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-gray-900">
              Projeto <span className="text-gradient">Decole</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Como Funciona", "Planos", "Depoimentos", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors px-4 py-2"
            >
              Entrar
            </Link>
            <Link href="/pagamento" className="btn-primary text-sm py-2.5 px-5">
              Começar Agora
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={cn("block h-0.5 bg-gray-600 transition-all", menuOpen && "rotate-45 translate-y-2")} />
              <span className={cn("block h-0.5 bg-gray-600 transition-all", menuOpen && "opacity-0")} />
              <span className={cn("block h-0.5 bg-gray-600 transition-all", menuOpen && "-rotate-45 -translate-y-2")} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-100"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {["Como Funciona", "Planos", "Depoimentos", "FAQ"].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-sm font-medium text-gray-700 py-2" onClick={() => setMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
                <Link href="/login" className="btn-secondary text-center text-sm py-3">Entrar</Link>
                <Link href="/pagamento" className="btn-primary text-center text-sm py-3 justify-center">
                  Começar Agora
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ──────────────────────────────────────────────────────────────
   HERO SECTION
────────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-hero">
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-40 w-96 h-96 rounded-full bg-brand-200/40 blur-3xl animate-blob" />
      <div className="absolute top-40 -right-40 w-96 h-96 rounded-full bg-violet-200/40 blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-20 left-1/2 w-80 h-80 rounded-full bg-rose-200/30 blur-3xl animate-blob animation-delay-4000" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(236,72,153,0.15) 1px, transparent 0)",
          backgroundSize: "40px 40px"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-brand-200 rounded-full px-4 py-2 mb-6 shadow-sm"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span className="text-sm font-semibold text-brand-700">+3.000 pessoas transformadas</span>
              <Crown className="w-4 h-4 text-brand-500" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-gray-900 mb-6"
            >
              Sua{" "}
              <span className="text-gradient">transformação</span>{" "}
              começa{" "}
              <span className="relative inline-block">
                agora
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C40 4 80 2 100 2C120 2 160 4 198 10" stroke="url(#underline-grad)" strokeWidth="3" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="underline-grad" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#2D4A38" />
                      <stop offset="1" stopColor="#3a8c64" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg"
            >
              Programa de emagrecimento de 21 dias com orientação médica e nutricional.
              Sem dietas restritivas. Sem sofrimento. Com resultados reais e duradouros.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {[
                { icon: "🍽️", text: "Cardápio Nutritivo" },
                { icon: "👩‍⚕️", text: "Orientação Médica" },
                { icon: "🏋️", text: "Treinos em Casa" },
                { icon: "💜", text: "Comunidade Ativa" },
              ].map((item) => (
                <span key={item.text}
                  className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-brand-100 rounded-full px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm">
                  <span>{item.icon}</span> {item.text}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link href="/pagamento" className="btn-primary text-base py-4 px-8">
                <Flame className="w-5 h-5" />
                Quero Começar Agora
              </Link>
              <button className="btn-secondary text-base py-4 px-8 flex items-center gap-2">
                <Play className="w-4 h-4 fill-current" />
                Ver Como Funciona
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-6 mt-8"
            >
              <div className="flex -space-x-2">
                {["bg-brand-700", "bg-brand-600", "bg-brand-500", "bg-brand-400"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 text-sm">★★★★★</div>
                <p className="text-xs text-gray-500 mt-0.5">4.9/5 de +3.000 alunos</p>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-green-500" />
                <span>7 dias de garantia</span>
              </div>
            </motion.div>
          </div>

          {/* Right — Trio photo */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:block"
          >
            <div className="relative">
              {/* Photo */}
              <div className="relative rounded-3xl overflow-hidden shadow-premium border-4 border-white/80">
                <Image
                  src="/team/trio.jpg"
                  alt="Francinne, Carol e Karine — equipe Projeto Decole"
                  width={600}
                  height={800}
                  className="w-full object-cover object-top"
                  priority
                />
                {/* Bottom overlay with team names */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6">
                  <p className="text-white/80 text-sm font-medium mb-1">A equipe do</p>
                  <p className="text-white font-display font-bold text-2xl">Projeto Decole</p>
                  <div className="flex gap-2 mt-2">
                    {["Dra. Francinne", "Carolina", "Karine"].map((n) => (
                      <span key={n} className="text-xs bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-full px-2 py-0.5">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating achievement badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass rounded-2xl px-3 py-2 shadow-brand border border-white/60"
              >
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-xs font-bold text-gray-800">+3.000 transformações 🏆</span>
                </div>
              </motion.div>

              {/* Floating result badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 glass rounded-2xl px-3 py-2 shadow-sm border border-white/60"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚖️</span>
                  <span className="text-xs font-bold text-gray-800">Perda média de 5 kg</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-400 font-medium">Descubra mais</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   SOCIAL PROOF BAR
────────────────────────────────────────────────────────────── */
function SocialProofBar() {
  const stats = [
    { value: "+3.000", label: "Alunos Ativos", icon: Users },
    { value: "4.9★", label: "Avaliação Média", icon: Star },
    { value: "-5 kg", label: "Perda Média", icon: BarChart2 },
    { value: "94%", label: "Taxa de Satisfação", icon: Heart },
    { value: "15 dias", label: "Resultado Visível", icon: Zap },
  ];

  return (
    <section className="py-12 bg-white border-y border-brand-100/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-2">
                <stat.icon className="w-5 h-5 text-brand-500" />
              </div>
              <p className="font-display text-2xl font-bold text-gradient mb-0.5">{stat.value}</p>
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   FEATURES SECTION
────────────────────────────────────────────────────────────── */
function FeaturesSection() {
  const features = [
    {
      icon: "🥗",
      title: "Cardápio Nutritivo e Prático",
      description: "Planos alimentares criados por nutricionista clínica e esportiva, com opções deliciosas, sem restrições absurdas e fáceis de seguir.",
      color: "from-green-50 to-emerald-50",
      border: "border-green-100",
    },
    {
      icon: "👩‍⚕️",
      title: "Orientação Médica",
      description: "Médica pós-graduada em nutrologia orienta seu processo de emagrecimento com base em evidências e no seu histórico de saúde.",
      color: "from-brand-50 to-cream-200",
      border: "border-brand-100",
    },
    {
      icon: "🏋️",
      title: "Treinos em Casa",
      description: "Planos de exercícios e corrida desenvolvidos para qualquer nível, sem precisar de academia.",
      color: "from-brand-50 to-brand-100",
      border: "border-brand-200",
    },
    {
      icon: "📊",
      title: "Dashboard de Progresso",
      description: "Acompanhe seu peso, hidratação, refeições e treinos com gráficos e relatórios detalhados.",
      color: "from-blue-50 to-cyan-50",
      border: "border-blue-100",
    },
    {
      icon: "🏆",
      title: "Gamificação & Conquistas",
      description: "Sistema de streaks, medalhas, XP e níveis para manter sua motivação em alta todos os dias.",
      color: "from-amber-50 to-yellow-50",
      border: "border-amber-100",
    },
    {
      icon: "💬",
      title: "Comunidade Exclusiva",
      description: "Grupo no WhatsApp + feed da plataforma com desafios, apoio mútuo e histórias inspiradoras.",
      color: "from-cream-100 to-cream-200",
      border: "border-cream-300",
    },
  ];

  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 rounded-full px-4 py-1.5 mb-4"
          >
            O que está incluído
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Tudo que você precisa para{" "}
            <span className="text-gradient">decolar de vez</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Uma plataforma completa pensada em cada detalhe da sua jornada de transformação.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn("card-premium p-6 bg-gradient-to-br", feature.color, "border", feature.border)}
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="font-display font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   HOW IT WORKS
────────────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: "📝",
      title: "Faça seu Cadastro",
      description: "Preencha nosso formulário inteligente com seus dados, objetivos, rotina e histórico de saúde.",
      color: "brand",
    },
    {
      step: "02",
      icon: "👩‍💻",
      title: "Nossa Equipe Analisa",
      description: "Nutricionista e médica recebem suas informações e preparam um plano de 21 dias baseado no seu perfil.",
      color: "violet",
    },
    {
      step: "03",
      icon: "🚀",
      title: "Comece sua Jornada",
      description: "Acesse sua área de membro, siga seu plano, registre seu progresso e veja os resultados acontecerem.",
      color: "rose",
    },
  ];

  return (
    <section className="py-24 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-white/80 rounded-full px-4 py-1.5 mb-4 border border-brand-100">
            Simples assim
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Como o <span className="text-gradient">Projeto Decole</span> funciona
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Em apenas 3 passos você começa sua transformação com todo o suporte que precisa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-brand opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative text-center"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg",
                step.color === "brand" && "bg-gradient-brand shadow-brand",
                step.color === "violet" && "bg-gradient-to-br from-violet-500 to-purple-600 shadow-violet-300/50",
                step.color === "rose" && "bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-300/50"
              )}>
                {step.icon}
              </div>
              <div className="absolute top-0 right-0 md:right-auto md:left-full md:top-0 font-display text-6xl font-black text-gray-100 -z-10 select-none">
                {step.step}
              </div>
              <h3 className="font-display font-bold text-xl text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   TEAM SECTION
────────────────────────────────────────────────────────────── */
function TeamSection() {
  const team = [
    {
      name: "Dra. Francinne",
      role: "Médica Pós-Graduada em Nutrologia",
      description:
        "Médica pós-graduada em nutrologia e especialista em emagrecimento. Ela mesma perdeu 13 kg com o próprio método que ensina. Orienta cada aluno com base em evidências e no histórico individual de saúde, com precisão e cuidado.",
      photo: "/team/francinne.jpg",
      emoji: "👩‍⚕️",
      gradient: "from-brand-900 via-brand-700 to-brand-600",
      badges: ["Pós-Grad. Nutrologia", "CRM Ativo", "+500 pacientes"],
      instagram: "@dra.francinne",
      highlight: "Perdeu 13 kg com o próprio método",
    },
    {
      name: "Karine",
      role: "Nutricionista Clínica e Esportiva",
      description:
        "Nutricionista clínica e esportiva com vivência real: já pesou 119 kg e transformou sua vida através da reeducação alimentar. Cria cardápios deliciosos, práticos e 100% sem restrições absurdas — porque comida boa faz parte da jornada.",
      photo: "/team/karine.jpg",
      emoji: "🥗",
      gradient: "from-brand-800 via-brand-600 to-brand-500",
      badges: ["Nutricionista Clínica", "CRN Ativo", "Esportiva"],
      instagram: "@karine.nutri",
      highlight: "Já pesou 119 kg — se transformou de verdade",
    },
    {
      name: "Carolina",
      role: "Especialista em Autoestima",
      description:
        "Criadora de conteúdo e especialista em imagem corporal e autoestima. É o coração da comunidade Decole — motiva, acolhe e inspira cada aluno a enxergar sua transformação além da balança.",
      photo: "/team/carol.jpg",
      emoji: "✨",
      gradient: "from-brand-700 via-brand-500 to-brand-400",
      badges: ["Coach de Autoestima", "Criadora de Conteúdo", "Comunidade"],
      instagram: "@caarolsimaozilio",
      highlight: "O coração da nossa comunidade",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 rounded-full px-4 py-1.5 mb-4"
          >
            Quem está do seu lado
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Profissionais que{" "}
            <span className="text-gradient">viveram a transformação</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-xl mx-auto"
          >
            Nossa equipe fala com propriedade — porque cada uma passou pelo mesmo processo que você vai passar.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="card-premium overflow-hidden group flex flex-col"
            >
              {/* Photo header */}
              <div className={cn(
                "relative h-72 bg-gradient-to-br overflow-hidden",
                member.gradient
              )}>
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                {/* Highlight pill */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center px-4">
                  <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1.5">
                    <p className="text-white text-xs font-semibold text-center">{member.highlight}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {member.badges.map((b) => (
                    <span key={b} className="text-xs bg-brand-50 text-brand-700 rounded-full px-2 py-0.5 font-medium border border-brand-100">
                      {b}
                    </span>
                  ))}
                </div>

                <h3 className="font-display font-bold text-xl text-gray-900 mb-0.5">{member.name}</h3>
                <p className="text-sm font-semibold text-brand-500 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">{member.description}</p>

                {/* Instagram */}
                <a
                  href={`https://instagram.com/${member.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-500 hover:text-brand-700 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  {member.instagram}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   TESTIMONIALS
────────────────────────────────────────────────────────────── */
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Juliana M.", location: "São Paulo, SP",
      result: "-11 kg em 2 meses",
      text: "Nunca pensei que perderia peso comendo tão bem! O cardápio é delicioso e a equipe responde tudo rapidinho no WhatsApp. Me sinto uma nova pessoa!",
      stars: 5, avatar: "J", color: "from-brand-700 to-brand-500"
    },
    {
      name: "Patricia R.", location: "Rio de Janeiro, RJ",
      result: "-8 kg em 45 dias",
      text: "Comecei o Projeto Decole sem acreditar muito, mas em 15 dias já vi diferença na balança e no espelho. A médica e a nutricionista são incríveis!",
      stars: 5, avatar: "P", color: "from-brand-800 to-brand-600"
    },
    {
      name: "Fernanda S.", location: "Belo Horizonte, MG",
      result: "-6 kg em 30 dias",
      text: "O que me conquistou foi a humanidade da equipe. Elas entendem a gente porque passaram pelo mesmo. A comunidade é muito acolhedora!",
      stars: 5, avatar: "F", color: "from-brand-600 to-brand-400"
    },
    {
      name: "Camila L.", location: "Curitiba, PR",
      result: "-14 kg em 3 meses",
      text: "Tentei mil dietas antes. Essa é diferente porque é sustentável. Aprendi a comer de verdade e o meu relacionamento com a comida mudou completamente.",
      stars: 5, avatar: "C", color: "from-brand-900 to-brand-700"
    },
    {
      name: "Mariana T.", location: "Fortaleza, CE",
      result: "-9 kg em 6 semanas",
      text: "O dashboard é incrível! Adoro ver meu progresso dia a dia. As conquistas e o streak me motivam a não desistir. Me sinto num game de saúde!",
      stars: 5, avatar: "M", color: "from-amber-400 to-orange-500"
    },
    {
      name: "Ana Clara B.", location: "Brasília, DF",
      result: "-5 kg em 3 semanas",
      text: "Melhor investimento da minha vida. Vale muito mais do que o preço. A atenção é personalizada, parece que cuidam só de mim!",
      stars: 5, avatar: "A", color: "from-teal-400 to-cyan-500"
    },
  ];

  return (
    <section id="depoimentos" className="py-24 bg-gradient-hero overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-white/80 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4 border border-brand-100">
            Resultados reais
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quem decolou <span className="text-gradient">conta pra você.</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Mais de 3.000 pessoas já transformaram suas vidas com o Projeto Decole.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-premium p-6 bg-white"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={cn("w-11 h-11 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm", t.color)}>
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.location}</p>
                </div>
                <span className="text-xs font-bold text-brand-700 bg-brand-50 border border-brand-100 rounded-full px-2 py-1">
                  {t.result}
                </span>
              </div>
              <div className="flex text-yellow-400 mb-3 text-sm">
                {"★".repeat(t.stars)}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed italic">"{t.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   PRICING
────────────────────────────────────────────────────────────── */
function PricingSection() {
  const features = [
    "Acesso completo à plataforma",
    "Cardápio de 21 dias pela nutricionista",
    "Orientação médica individualizada",
    "Envio de dieta via PDF",
    "Dashboard de progresso com gráficos",
    "Suporte via WhatsApp",
    "Formulário inteligente de onboarding",
    "Gamificação completa (XP, conquistas, streaks)",
    "Comunidade exclusiva + desafios",
    "Treinos em casa adaptados",
    "Garantia de 7 dias ou dinheiro de volta",
  ];

  return (
    <section id="planos" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 rounded-full px-4 py-1.5 mb-4">
            Investimento único
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tudo que você precisa em{" "}
            <span className="text-gradient">um só plano</span>
          </h2>
          <p className="text-gray-600">Sem mensalidade. Sem surpresas. Acesso completo desde o primeiro dia.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl border-2 border-brand-400 bg-gradient-to-b from-brand-50 to-violet-50 shadow-brand-lg overflow-hidden"
        >
          {/* Top badge */}
          <div className="absolute -top-px left-1/2 -translate-x-1/2">
            <div className="bg-gradient-brand text-white text-xs font-bold rounded-b-2xl px-6 py-2 shadow">
              Acesso Completo
            </div>
          </div>

          <div className="p-8 md:p-12 pt-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              {/* Left: price block */}
              <div className="flex-shrink-0 text-center md:text-left">
                <p className="text-sm text-gray-500 mb-1">Valor único</p>
                <p className="text-sm text-gray-400 line-through mb-1">R$ 297,00</p>
                <div className="flex items-end gap-2 justify-center md:justify-start">
                  <span className="text-gray-500 text-xl font-semibold self-start mt-2">R$</span>
                  <span className="font-display text-7xl font-black text-gray-900 leading-none">197</span>
                  <span className="text-gray-500 text-xl font-semibold self-end mb-1">,00</span>
                </div>
                <p className="text-sm text-brand-600 font-semibold mt-2">Pagamento único · sem mensalidade</p>

                <Link
                  href="/pagamento"
                  className="btn-primary mt-6 inline-flex justify-center w-full md:w-auto"
                >
                  <Sparkles className="w-5 h-5" />
                  Quero Decolar Agora
                </Link>

                <p className="text-xs text-gray-400 mt-3 text-center">
                  Pagamento seguro via Hotmart
                </p>
              </div>

              {/* Right: features list */}
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 flex-1">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-brand-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 p-6 bg-green-50 rounded-3xl border border-green-200 max-w-2xl mx-auto"
        >
          <Shield className="w-12 h-12 text-green-500 flex-shrink-0" />
          <div className="text-center md:text-left">
            <h4 className="font-bold text-gray-900 mb-1">Garantia Total de 7 Dias</h4>
            <p className="text-sm text-gray-600">
              Se em 7 dias você não estiver satisfeito(a), devolvemos 100% do seu investimento. Sem burocracia. Sem perguntas.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   REAL RESULTS
────────────────────────────────────────────────────────────── */
function ResultsSection() {
  const whatsappScreenshots = [
    "/results/dep1.jpg",
    "/results/dep2.jpg",
    "/results/dep3.jpg",
    "/results/dep4.jpg",
    "/results/dep5.jpg",
    "/results/dep6.jpg",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-brand-700 bg-brand-50 rounded-full px-4 py-1.5 mb-4"
          >
            Resultados reais de alunos reais
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Transformações que{" "}
            <span className="text-gradient">falam por si</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-xl mx-auto"
          >
            21 dias. Sem restrições absurdas. Com resultado visível.
          </motion.p>
        </div>

        {/* Before / After photos */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {[
            { src: "/results/resultado1.jpg", label: "Antes → Depois • Vista frontal" },
            { src: "/results/resultado2.jpg", label: "Antes → Depois • Vista lateral" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative rounded-3xl overflow-hidden shadow-premium border-2 border-brand-100 group"
            >
              <Image
                src={item.src}
                alt={item.label}
                width={800}
                height={800}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <span className="text-white text-sm font-semibold">{item.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp testimonial screenshots */}
        <div className="mb-8">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wide mb-8">
            O que os alunos estão dizendo no WhatsApp
          </p>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {whatsappScreenshots.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="break-inside-avoid rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <Image
                  src={src}
                  alt={`Depoimento ${i + 1}`}
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   FAQ
────────────────────────────────────────────────────────────── */
function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    {
      q: "Para quem é o Projeto Decole?",
      a: "O Projeto Decole é para qualquer mulher que deseja emagrecer de forma saudável, sem dietas restritivas e com suporte profissional. Seja você iniciante ou alguém que já tentou de tudo.",
    },
    {
      q: "Preciso ir a uma academia?",
      a: "Não! Todos os treinos são desenvolvidos para serem feitos em casa, sem equipamentos. Você também recebe um plano de corrida progressivo para começar do zero.",
    },
    {
      q: "Quanto tempo leva para ver resultado?",
      a: "A maioria dos alunos relata ver diferença visual já na primeira semana. A perda média é de 5 kg nos 21 dias do programa, com hábitos sustentáveis.",
    },
    {
      q: "Como funciona o programa?",
      a: "Você preenche um formulário detalhado, nossa nutricionista cria seu plano alimentar de 21 dias e a médica faz uma orientação com base no seu perfil. O suporte acontece via WhatsApp e dentro da plataforma.",
    },
    {
      q: "O cardápio é individualizado?",
      a: "O cardápio é elaborado pela nutricionista com base nas suas informações, gostos e intolerâncias — prático, saboroso e sem restrições absurdas.",
    },
    {
      q: "Posso cancelar quando quiser?",
      a: "Sim, você pode cancelar sua assinatura a qualquer momento, sem multa. E ainda tem 7 dias de garantia total após a compra.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-gradient-hero">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-white/80 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4 border border-brand-100">
            Dúvidas frequentes
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Perguntas <span className="text-gradient">frequentes</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card-premium bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-gray-900 text-sm md:text-base pr-4">{faq.q}</span>
                <ChevronDown
                  className={cn("w-5 h-5 text-brand-500 flex-shrink-0 transition-transform", open === i && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   FINAL CTA
────────────────────────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-brand" />
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "30px 30px"
        }}
      />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/30">
            <Crown className="w-4 h-4 text-yellow-300" />
            <span className="text-white text-sm font-semibold">Sua vez de decolar</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Sua transformação começa<br />com uma única decisão
          </h2>
          <p className="text-lg text-white/85 mb-10 max-w-xl mx-auto leading-relaxed">
            Junte-se a mais de 3.000 pessoas que já escolheram cuidar de si.
            Sem dietas restritivas. Com resultado real. Com suporte de verdade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pagamento"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-600 font-bold text-base py-4 px-8 rounded-full hover:bg-brand-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Flame className="w-5 h-5" />
              Quero Minha Transformação
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-white/70 text-sm">
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4" />
              <span>7 dias de garantia</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4" />
              <span>Pagamento 100% seguro</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              <span>Acesso imediato</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   FOOTER
────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Projeto <span className="text-gradient">Decole</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xs">
              O programa de transformação feminina mais completo do Brasil.
              Saúde, autoestima e resultados reais.
            </p>
            <div className="flex gap-3">
              {[Instagram, Youtube, MessageCircle].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-brand-500 border border-white/10 flex items-center justify-center transition-all">
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Plataforma</h4>
            <ul className="space-y-2.5">
              {["Como Funciona", "Planos", "Depoimentos", "FAQ", "Blog"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-gray-400 hover:text-brand-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {["Termos de Uso", "Privacidade", "Cookies", "Reembolso"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-gray-400 hover:text-brand-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2026 Projeto Decole. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Lock className="w-3 h-3" />
            <span>Pagamento 100% seguro • SSL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────
   MAIN PAGE
────────────────────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SocialProofBar />
      <FeaturesSection />
      <HowItWorks />
      <TeamSection />
      <TestimonialsSection />
      <ResultsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
