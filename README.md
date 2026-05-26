# ✨ Projeto Decole — SaaS Premium de Transformação Feminina

Plataforma completa de emagrecimento e acompanhamento de saúde feminina, com área de membros, dashboard personalizado, gamificação, comunidade, automação de emails e gestão para nutricionista, médica e administradores.

---

## 🚀 Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS + CSS Variables |
| Animações | Framer Motion |
| Backend/DB | Supabase (PostgreSQL + Auth + Storage) |
| Emails | Resend |
| Pagamentos | Hotmart Webhook + Stripe |
| Gráficos | Recharts |
| UI Components | Radix UI + Lucide Icons |

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx                    # Landing Page
│   ├── layout.tsx                  # Root Layout
│   ├── globals.css                 # Design System
│   ├── (auth)/
│   │   ├── login/page.tsx          # Login
│   │   └── cadastro/page.tsx       # Cadastro (3 etapas)
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Dashboard Layout + Sidebar
│   │   ├── dashboard/page.tsx      # Dashboard do Paciente
│   │   ├── nutricionista/page.tsx  # Área da Nutricionista
│   │   ├── medica/page.tsx         # Área Médica
│   │   ├── admin/page.tsx          # Painel Administrativo
│   │   └── comunidade/page.tsx     # Comunidade
│   ├── onboarding/page.tsx         # Formulário Inteligente (6 etapas)
│   └── api/
│       ├── emails/send/route.ts    # Envio de emails
│       ├── onboarding/route.ts     # Salvar onboarding
│       └── webhooks/hotmart/route.ts # Webhook Hotmart
├── components/
│   ├── dashboard/Sidebar.tsx       # Sidebar com collapse
│   └── providers/ThemeProvider.tsx # Dark mode
├── lib/
│   ├── supabase.ts                 # Cliente Supabase
│   ├── utils.ts                    # Funções utilitárias
│   └── emails/templates.ts         # Templates de email HTML
├── types/
│   └── index.ts                    # Tipos TypeScript completos
supabase/
└── schema.sql                      # Schema completo do banco
```

---

## ⚡ Instalação Rápida

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.local.example .env.local
# Preencher todas as variáveis
```

### 3. Configurar Supabase
1. Crie um projeto em [supabase.com](https://supabase.com)
2. Execute o arquivo `supabase/schema.sql` no SQL Editor
3. Copie a URL e a Anon Key para o `.env.local`

### 4. Configurar Resend (email)
1. Crie conta em [resend.com](https://resend.com)
2. Gere uma API Key e adicione ao `.env.local`
3. Configure o domínio de envio

### 5. Rodar o projeto
```bash
npm run dev
```

Acesse: `http://localhost:3000`

---

## 🗺️ Páginas e Rotas

| Rota | Descrição |
|---|---|
| `/` | Landing Page premium |
| `/login` | Login com Google OAuth |
| `/cadastro` | Cadastro em 3 etapas + escolha de plano |
| `/onboarding` | Formulário inteligente (6 etapas) |
| `/dashboard` | Dashboard do Paciente |
| `/dashboard/progresso` | Histórico de peso e métricas |
| `/dashboard/dieta` | Cardápio personalizado |
| `/dashboard/treinos` | Plano de treinos |
| `/dashboard/conquistas` | Gamificação + medalhas |
| `/dashboard/comunidade` | Feed + desafios |
| `/dashboard/exames` | Resultados de exames |
| `/nutricionista` | Área da nutricionista |
| `/medica` | Área médica |
| `/admin` | Painel administrativo |

---

## 📧 Automações de Email

| Trigger | Template |
|---|---|
| Novo cadastro | `welcome` — Boas-vindas + próximos passos |
| Onboarding completo | `new_patient` — Notifica a equipe |
| Dieta enviada | `diet_sent` — Notifica a paciente |
| Streak em risco | `streak` — Reengajamento |
| Conquista desbloqueada | `achievement` — Celebração |
| Relatório semanal | `weekly_progress` — Resumo da semana |

---

## 🎮 Sistema de Gamificação

| Nível | XP Necessário | Label |
|---|---|---|
| 1 | 0–100 | Iniciante |
| 2 | 100–300 | Determinada |
| 3 | 300–600 | Focada |
| 4 | 600–1000 | Guerreira |
| 5 | 1000–1500 | Campeã |
| 6 | 1500–2500 | Elite |
| 7 | 2500+ | Lendária |

---

## 💳 Integrações de Pagamento

- **Hotmart**: Webhook em `/api/webhooks/hotmart` — detecta compra e atualiza plano automaticamente
- **Stripe**: Integração direta para planos recorrentes
- **Mercado Pago**: Via redirect para checkout

---

## 🔐 Segurança

- Row Level Security (RLS) no Supabase para todos os dados sensíveis
- Pacientes só veem seus próprios dados
- Nutricionistas e médicas veem pacientes vinculados
- Admins têm acesso total
- Fotos criptografadas no Supabase Storage

---

## 🎨 Design System

**Cores principais:**
- Brand Pink: `#ec4899`
- Violet: `#8b5cf6`
- Rose: `#f43f5e`
- Gold (conquistas): `#f59e0b`

**Componentes:**
- `.glass` — Glassmorphism
- `.card-premium` — Cartão com hover elevado
- `.btn-primary` — Botão gradiente
- `.input-premium` — Input estilizado
- `.text-gradient` — Texto gradiente
- `.glow-brand` — Efeito glow

---

## 📱 Responsividade

- Mobile-first design
- Sidebar colapsável no mobile com overlay
- Grid adaptativo em todos os dashboards
- Touch-friendly em todos os componentes

---

Feito com 💜 para o **Projeto Decole**
# projeto-decole
