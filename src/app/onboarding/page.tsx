"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Upload, Scale, Ruler, Target, Heart, Dumbbell, Apple, Pill, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Types ── */
interface FormData {
  // Step 1 — Personal
  weight: string; height: string; goal_weight: string; age: string; gender: string;
  // Step 2 — Goal
  primary_goal: string; timeline: string; motivation: string;
  // Step 3 — Lifestyle
  activity_level: string; sleep_hours: string; stress_level: string; work_schedule: string;
  // Step 4 — Nutrition
  dietary_restrictions: string[]; food_allergies: string; favorite_foods: string; disliked_foods: string; water_intake: string;
  // Step 5 — Health
  health_conditions: string[]; medications: string; previous_diets: string; symptoms: string[];
  // Step 6 — Extra
  expectations: string; questions: string; how_heard: string;
}

const TOTAL_STEPS = 6;

const goals = [
  { id: "lose_weight", label: "Emagrecer", icon: "⚖️", desc: "Perder peso de forma saudável" },
  { id: "gain_muscle", label: "Ganhar massa", icon: "💪", desc: "Fortalecer e tonificar o corpo" },
  { id: "maintain", label: "Manutenção", icon: "🎯", desc: "Manter meu peso atual" },
  { id: "health", label: "Saúde geral", icon: "❤️", desc: "Melhorar minha saúde e bem-estar" },
  { id: "energy", label: "Mais energia", icon: "⚡", desc: "Aumentar disposição e vitalidade" },
  { id: "postpartum", label: "Pós-parto", icon: "👶", desc: "Recuperação saudável após gestação" },
];

const activityLevels = [
  { id: "sedentary", label: "Sedentária", icon: "🛋️", desc: "Pouco ou nenhum exercício" },
  { id: "light", label: "Levemente ativa", icon: "🚶", desc: "Caminhadas leves 1-3x/semana" },
  { id: "moderate", label: "Moderadamente ativa", icon: "🏃", desc: "Exercícios 3-5x/semana" },
  { id: "active", label: "Muito ativa", icon: "🏋️", desc: "Treinos intensos 5-6x/semana" },
  { id: "athlete", label: "Atleta", icon: "🏆", desc: "Treino intenso todos os dias" },
];

const dietaryOptions = [
  "Vegetariana", "Vegana", "Sem glúten", "Sem lactose",
  "Low carb", "Cetogênica", "Intolerância à frutose", "Nenhuma restrição"
];

const healthConditions = [
  "Hipertensão", "Diabetes tipo 1", "Diabetes tipo 2", "Hipotireoidismo",
  "Hipertireoidismo", "PCOS", "Endometriose", "Síndrome metabólica",
  "Colesterol alto", "Ansiedade/Depressão", "Fibromialgia", "Nenhuma"
];

const symptoms = [
  "Inchaço frequente", "Prisão de ventre", "Compulsão alimentar", "Falta de energia",
  "Insônia", "Menstruação irregular", "Queda de cabelo", "Nenhum"
];

/* ── Step components ── */
function StepPersonal({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">📊</div>
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Seus dados físicos</h2>
        <p className="text-gray-500 text-sm">Precisamos dessas informações para personalizar seu plano.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            <Scale className="inline w-4 h-4 mr-1 text-brand-400" />Peso atual (kg)
          </label>
          <input type="number" placeholder="Ex: 82.5" value={data.weight}
            onChange={(e) => setData({ ...data, weight: e.target.value })}
            className="input-premium" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            <Ruler className="inline w-4 h-4 mr-1 text-brand-400" />Altura (cm)
          </label>
          <input type="number" placeholder="Ex: 165" value={data.height}
            onChange={(e) => setData({ ...data, height: e.target.value })}
            className="input-premium" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            <Target className="inline w-4 h-4 mr-1 text-brand-400" />Peso desejado (kg)
          </label>
          <input type="number" placeholder="Ex: 68" value={data.goal_weight}
            onChange={(e) => setData({ ...data, goal_weight: e.target.value })}
            className="input-premium" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Idade</label>
          <input type="number" placeholder="Ex: 32" value={data.age}
            onChange={(e) => setData({ ...data, age: e.target.value })}
            className="input-premium" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Gênero</label>
        <div className="grid grid-cols-3 gap-3">
          {[{ id: "female", label: "Feminino", icon: "♀️" },
            { id: "male", label: "Masculino", icon: "♂️" },
            { id: "other", label: "Outro", icon: "⚧" }].map((g) => (
            <button key={g.id} onClick={() => setData({ ...data, gender: g.id })}
              className={cn("p-3 rounded-2xl border-2 text-center transition-all",
                data.gender === g.id ? "border-brand-400 bg-brand-50" : "border-gray-200 hover:border-gray-300")}>
              <div className="text-2xl mb-1">{g.icon}</div>
              <p className="text-sm font-semibold text-gray-800">{g.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* BMI preview */}
      {data.weight && data.height && (
        <div className="bg-gradient-to-r from-brand-50 to-violet-50 rounded-2xl p-4 border border-brand-100">
          <p className="text-sm text-gray-600">
            IMC estimado: <strong className="text-brand-600">
              {(parseFloat(data.weight) / Math.pow(parseFloat(data.height) / 100, 2)).toFixed(1)}
            </strong>
          </p>
        </div>
      )}
    </div>
  );
}

function StepGoal({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🎯</div>
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Qual é seu objetivo?</h2>
        <p className="text-gray-500 text-sm">Escolha o que mais representa o que você quer alcançar.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {goals.map((goal) => (
          <button key={goal.id} onClick={() => setData({ ...data, primary_goal: goal.id })}
            className={cn("p-4 rounded-2xl border-2 text-left transition-all",
              data.primary_goal === goal.id ? "border-brand-400 bg-brand-50" : "border-gray-200 hover:border-gray-300")}>
            <div className="text-2xl mb-1.5">{goal.icon}</div>
            <p className="text-sm font-bold text-gray-900">{goal.label}</p>
            <p className="text-xs text-gray-500 mt-0.5">{goal.desc}</p>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Em quanto tempo você quer ver resultado?
        </label>
        <select value={data.timeline} onChange={(e) => setData({ ...data, timeline: e.target.value })}
          className="input-premium">
          <option value="">Selecione...</option>
          <option value="1month">1 mês</option>
          <option value="2months">2 meses</option>
          <option value="3months">3 meses</option>
          <option value="6months">6 meses</option>
          <option value="no_rush">Sem pressa, quero resultados duradouros</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          O que te motivou a buscar ajuda agora? (opcional)
        </label>
        <textarea value={data.motivation}
          onChange={(e) => setData({ ...data, motivation: e.target.value })}
          placeholder="Ex: Uma viagem especial, quero ter mais energia para brincar com meus filhos..."
          rows={3}
          className="input-premium resize-none"
        />
      </div>
    </div>
  );
}

function StepLifestyle({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🌙</div>
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Sua rotina de vida</h2>
        <p className="text-gray-500 text-sm">Entender sua rotina nos ajuda a criar um plano que realmente se encaixe.</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          <Dumbbell className="inline w-4 h-4 mr-1 text-brand-400" />Nível de atividade física
        </label>
        <div className="space-y-2">
          {activityLevels.map((level) => (
            <button key={level.id} onClick={() => setData({ ...data, activity_level: level.id })}
              className={cn("w-full flex items-center gap-3 p-3 rounded-2xl border-2 text-left transition-all",
                data.activity_level === level.id ? "border-brand-400 bg-brand-50" : "border-gray-200 hover:border-gray-300")}>
              <span className="text-xl">{level.icon}</span>
              <div>
                <p className="text-sm font-bold text-gray-900">{level.label}</p>
                <p className="text-xs text-gray-500">{level.desc}</p>
              </div>
              {data.activity_level === level.id && (
                <CheckCircle2 className="w-5 h-5 text-brand-500 ml-auto flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Horas de sono/noite</label>
          <select value={data.sleep_hours} onChange={(e) => setData({ ...data, sleep_hours: e.target.value })}
            className="input-premium">
            <option value="">Selecione...</option>
            {["4", "5", "6", "7", "8", "9+"].map(h => <option key={h} value={h}>{h} horas</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nível de estresse</label>
          <select value={data.stress_level} onChange={(e) => setData({ ...data, stress_level: e.target.value })}
            className="input-premium">
            <option value="">Selecione...</option>
            <option value="1">1 — Muito baixo</option>
            <option value="2">2 — Baixo</option>
            <option value="3">3 — Moderado</option>
            <option value="4">4 — Alto</option>
            <option value="5">5 — Muito alto</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Horário de trabalho</label>
        <select value={data.work_schedule} onChange={(e) => setData({ ...data, work_schedule: e.target.value })}
          className="input-premium">
          <option value="">Selecione...</option>
          <option value="morning">Manhã (06h-14h)</option>
          <option value="afternoon">Tarde (14h-22h)</option>
          <option value="night">Noite (22h-06h)</option>
          <option value="office">Comercial (08h-18h)</option>
          <option value="home">Home office</option>
          <option value="flexible">Flexível</option>
          <option value="no_work">Não trabalho</option>
        </select>
      </div>
    </div>
  );
}

function StepNutrition({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  const toggleRestriction = (item: string) => {
    const current = data.dietary_restrictions || [];
    setData({
      ...data,
      dietary_restrictions: current.includes(item)
        ? current.filter((r) => r !== item)
        : [...current, item],
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🥗</div>
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Alimentação</h2>
        <p className="text-gray-500 text-sm">Queremos montar um cardápio que você realmente vai amar.</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          <Apple className="inline w-4 h-4 mr-1 text-brand-400" />Restrições alimentares
        </label>
        <div className="flex flex-wrap gap-2">
          {dietaryOptions.map((option) => (
            <button key={option}
              onClick={() => toggleRestriction(option)}
              className={cn("px-3 py-1.5 rounded-full border-2 text-sm font-medium transition-all",
                data.dietary_restrictions?.includes(option)
                  ? "border-brand-400 bg-brand-50 text-brand-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300")}>
              {option}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Alergias alimentares</label>
        <input type="text" placeholder="Ex: amendoim, frutos do mar, ovo..."
          value={data.food_allergies}
          onChange={(e) => setData({ ...data, food_allergies: e.target.value })}
          className="input-premium" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Alimentos favoritos</label>
          <textarea placeholder="Ex: frango, arroz, frutas..."
            value={data.favorite_foods}
            onChange={(e) => setData({ ...data, favorite_foods: e.target.value })}
            rows={3} className="input-premium resize-none" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Não gosto de</label>
          <textarea placeholder="Ex: fígado, brócolis, cebola..."
            value={data.disliked_foods}
            onChange={(e) => setData({ ...data, disliked_foods: e.target.value })}
            rows={3} className="input-premium resize-none" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Quantos copos de água você bebe por dia?</label>
        <select value={data.water_intake}
          onChange={(e) => setData({ ...data, water_intake: e.target.value })}
          className="input-premium">
          <option value="">Selecione...</option>
          <option value="less_1">Menos de 1 litro</option>
          <option value="1_2">Entre 1 e 2 litros</option>
          <option value="2_3">Entre 2 e 3 litros</option>
          <option value="more_3">Mais de 3 litros</option>
        </select>
      </div>
    </div>
  );
}

function StepHealth({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  const toggleCondition = (item: string) => {
    const current = data.health_conditions || [];
    setData({
      ...data,
      health_conditions: current.includes(item)
        ? current.filter((c) => c !== item)
        : [...current, item],
    });
  };

  const toggleSymptom = (item: string) => {
    const current = data.symptoms || [];
    setData({
      ...data,
      symptoms: current.includes(item)
        ? current.filter((s) => s !== item)
        : [...current, item],
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">❤️</div>
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Histórico de saúde</h2>
        <p className="text-gray-500 text-sm">Essas informações são confidenciais e essenciais para sua segurança.</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          <Heart className="inline w-4 h-4 mr-1 text-brand-400" />Condições de saúde
        </label>
        <div className="flex flex-wrap gap-2">
          {healthConditions.map((cond) => (
            <button key={cond} onClick={() => toggleCondition(cond)}
              className={cn("px-3 py-1.5 rounded-full border-2 text-sm font-medium transition-all",
                data.health_conditions?.includes(cond)
                  ? "border-red-400 bg-red-50 text-red-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300")}>
              {cond}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          <Pill className="inline w-4 h-4 mr-1 text-brand-400" />Medicamentos em uso (se houver)
        </label>
        <textarea placeholder="Ex: metformina 500mg, levotiroxina 50mcg..."
          value={data.medications}
          onChange={(e) => setData({ ...data, medications: e.target.value })}
          rows={2} className="input-premium resize-none" />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Sintomas frequentes</label>
        <div className="flex flex-wrap gap-2">
          {symptoms.map((sym) => (
            <button key={sym} onClick={() => toggleSymptom(sym)}
              className={cn("px-3 py-1.5 rounded-full border-2 text-sm font-medium transition-all",
                data.symptoms?.includes(sym)
                  ? "border-amber-400 bg-amber-50 text-amber-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300")}>
              {sym}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tentativas anteriores de dieta</label>
        <textarea placeholder="Conte-nos o que já tentou e o que aconteceu..."
          value={data.previous_diets}
          onChange={(e) => setData({ ...data, previous_diets: e.target.value })}
          rows={3} className="input-premium resize-none" />
      </div>
    </div>
  );
}

function StepExtra({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">✨</div>
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Quase lá!</h2>
        <p className="text-gray-500 text-sm">Só mais algumas informações para completarmos seu perfil.</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Qual sua expectativa com o Projeto Decole?</label>
        <textarea placeholder="O que você espera transformar na sua vida com nosso programa?"
          value={data.expectations}
          onChange={(e) => setData({ ...data, expectations: e.target.value })}
          rows={3} className="input-premium resize-none" />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Dúvidas ou mensagem para a equipe (opcional)</label>
        <textarea placeholder="Fique à vontade para perguntar ou contar mais sobre você..."
          value={data.questions}
          onChange={(e) => setData({ ...data, questions: e.target.value })}
          rows={3} className="input-premium resize-none" />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Como nos conheceu?</label>
        <select value={data.how_heard}
          onChange={(e) => setData({ ...data, how_heard: e.target.value })}
          className="input-premium">
          <option value="">Selecione...</option>
          <option value="instagram">Instagram</option>
          <option value="tiktok">TikTok</option>
          <option value="youtube">YouTube</option>
          <option value="google">Google</option>
          <option value="indication">Indicação de amiga</option>
          <option value="other">Outro</option>
        </select>
      </div>

      {/* Photo upload (optional) */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Fotos iniciais (opcional, mas ajuda no acompanhamento)
        </label>
        <div className="grid grid-cols-3 gap-3">
          {["Frente", "Lado", "Costas"].map((label) => (
            <label key={label}
              className="border-2 border-dashed border-brand-200 rounded-2xl p-4 text-center cursor-pointer hover:border-brand-400 hover:bg-brand-50/50 transition-all">
              <Upload className="w-6 h-6 text-brand-300 mx-auto mb-1" />
              <p className="text-xs text-gray-500 font-medium">{label}</p>
              <input type="file" accept="image/*" className="hidden" />
            </label>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Fotos são 100% privadas e vistas apenas pela equipe médica.
        </p>
      </div>
    </div>
  );
}

/* ── Main Onboarding Page ── */
export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [data, setData] = useState<FormData>({
    weight: "", height: "", goal_weight: "", age: "", gender: "",
    primary_goal: "", timeline: "", motivation: "",
    activity_level: "", sleep_hours: "", stress_level: "", work_schedule: "",
    dietary_restrictions: [], food_allergies: "", favorite_foods: "", disliked_foods: "", water_intake: "",
    health_conditions: [], medications: "", previous_diets: "", symptoms: [],
    expectations: "", questions: "", how_heard: "",
  });

  async function handleFinish() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2500));
    setCompleted(true);
  }

  const stepTitles = ["Dados físicos", "Objetivo", "Rotina", "Alimentação", "Saúde", "Finalizar"];

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full text-center"
        >
          <div className="card-premium bg-white p-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="w-20 h-20 rounded-full bg-gradient-brand flex items-center justify-center mx-auto mb-6 shadow-brand-lg"
            >
              <CheckCircle2 className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="font-display text-3xl font-black text-gray-900 mb-3">
              Tudo certo! 🎉
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Suas informações foram enviadas para nossa equipe.
              A Karine (nutricionista) e a Dra. Francinne vão analisar seu perfil e montar seu plano personalizado.
              Você será notificada em breve por e-mail e WhatsApp!
            </p>
            <div className="bg-brand-50 rounded-2xl p-4 mb-6 border border-brand-100 text-left">
              <p className="text-sm font-semibold text-brand-700 mb-2">📋 Próximos passos:</p>
              <ul className="space-y-1.5">
                {[
                  "Nossa equipe analisa seu formulário (até 24h)",
                  "Você recebe seu cardápio personalizado",
                  "Acessa o dashboard e começa sua jornada",
                ].map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                    <span className="text-brand-500 font-bold">{i + 1}.</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <a href="/dashboard" className="btn-primary w-full justify-center text-base py-4">
              Acessar minha área
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <div className="flex items-center justify-between p-4 md:p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900">
            Projeto <span className="text-gradient">Decole</span>
          </span>
        </div>
        <span className="text-sm text-gray-500 font-medium">
          {step} de {TOTAL_STEPS}
        </span>
      </div>

      {/* Progress */}
      <div className="max-w-2xl mx-auto px-4 md:px-6 mb-6">
        <div className="flex gap-1.5 mb-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} className={cn(
              "flex-1 h-1.5 rounded-full transition-all duration-500",
              i < step ? "bg-gradient-brand" : "bg-gray-200"
            )} />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-brand-600">{stepTitles[step - 1]}</p>
          <p className="text-xs text-gray-400">{Math.round((step / TOTAL_STEPS) * 100)}% concluído</p>
        </div>
      </div>

      {/* Form card */}
      <div className="max-w-2xl mx-auto px-4 md:px-6 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="card-premium bg-white p-6 md:p-8"
          >
            {step === 1 && <StepPersonal data={data} setData={setData} />}
            {step === 2 && <StepGoal data={data} setData={setData} />}
            {step === 3 && <StepLifestyle data={data} setData={setData} />}
            {step === 4 && <StepNutrition data={data} setData={setData} />}
            {step === 5 && <StepHealth data={data} setData={setData} />}
            {step === 6 && <StepExtra data={data} setData={setData} />}

            {/* Navigation */}
            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <button onClick={() => setStep(step - 1)}
                  className="btn-secondary flex-shrink-0 px-5 justify-center">
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </button>
              )}
              <button
                onClick={() => step < TOTAL_STEPS ? setStep(step + 1) : handleFinish()}
                disabled={loading}
                className={cn("btn-primary flex-1 justify-center text-base py-4", loading && "opacity-70")}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando seu perfil...
                  </div>
                ) : step < TOTAL_STEPS ? (
                  <>Próximo <ArrowRight className="w-4 h-4" /></>
                ) : (
                  <>🚀 Finalizar meu perfil</>
                )}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
