/* ================================================
   PROJETO DECOLE — EMAIL TEMPLATES
   Powered by Resend
================================================ */

export interface EmailData {
  name: string;
  email: string;
  [key: string]: string | number | undefined;
}

/* ── Base HTML wrapper ── */
function emailBase(content: string): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Projeto Decole</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #fdf2f8; }
  .wrapper { max-width: 600px; margin: 0 auto; padding: 32px 16px; }
  .card { background: white; border-radius: 24px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
  .header { background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%); padding: 40px 32px; text-align: center; }
  .header-logo { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 12px; }
  .header-logo-icon { width: 36px; height: 36px; background: rgba(255,255,255,0.2); border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; font-size: 18px; }
  .header-title { color: white; font-size: 20px; font-weight: 700; }
  .header h1 { color: white; font-size: 28px; font-weight: 800; line-height: 1.2; margin-top: 8px; }
  .header p { color: rgba(255,255,255,0.85); font-size: 15px; margin-top: 8px; }
  .body { padding: 36px 32px; }
  .greeting { font-size: 22px; font-weight: 700; color: #0f0a14; margin-bottom: 12px; }
  .text { font-size: 15px; color: #4b5563; line-height: 1.7; margin-bottom: 16px; }
  .highlight { background: linear-gradient(135deg, #fdf2f8, #fce7f3); border: 1px solid rgba(236,72,153,0.15); border-radius: 16px; padding: 20px 24px; margin: 20px 0; }
  .highlight-title { font-size: 13px; font-weight: 700; color: #9d174d; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
  .btn { display: inline-block; background: linear-gradient(135deg, #ec4899, #8b5cf6); color: white; font-size: 15px; font-weight: 700; padding: 16px 32px; border-radius: 100px; text-decoration: none; margin: 20px 0; box-shadow: 0 4px 20px rgba(236,72,153,0.35); }
  .steps { list-style: none; margin: 20px 0; }
  .steps li { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 14px; color: #374151; }
  .steps li:last-child { border-bottom: none; }
  .step-num { width: 24px; height: 24px; background: linear-gradient(135deg, #ec4899, #8b5cf6); color: white; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
  .footer { background: #1a1025; padding: 24px 32px; text-align: center; }
  .footer p { color: #6b7280; font-size: 12px; line-height: 1.6; }
  .footer a { color: #ec4899; text-decoration: none; }
  .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(236,72,153,0.2), transparent); margin: 24px 0; }
  .stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; }
  .stat { text-align: center; background: #fdf2f8; border: 1px solid rgba(236,72,153,0.1); border-radius: 12px; padding: 16px 8px; }
  .stat-value { font-size: 22px; font-weight: 800; background: linear-gradient(135deg, #ec4899, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .stat-label { font-size: 11px; color: #6b7280; margin-top: 4px; font-weight: 500; }
  .achievement { display: flex; align-items: center; gap: 12px; background: linear-gradient(135deg, #fffbeb, #fef3c7); border: 1px solid rgba(245,158,11,0.2); border-radius: 12px; padding: 12px 16px; margin: 8px 0; }
  .achievement-icon { font-size: 24px; }
  .achievement-title { font-weight: 700; color: #92400e; font-size: 14px; }
  .achievement-desc { font-size: 12px; color: #78350f; }
</style>
</head>
<body>
<div class="wrapper">
  <div class="card">
    ${content}
    <div class="footer">
      <p>© 2026 Projeto Decole · Todos os direitos reservados</p>
      <p style="margin-top:8px;">
        <a href="#">Cancelar inscrição</a> ·
        <a href="#">Política de Privacidade</a> ·
        <a href="#">Suporte</a>
      </p>
      <p style="margin-top:8px;color:#4b5563;">💜 Feito com amor para sua transformação</p>
    </div>
  </div>
</div>
</body>
</html>`;
}

/* ── 1. Welcome Email ── */
export function welcomeEmail(data: EmailData): { subject: string; html: string } {
  return {
    subject: `✨ Bem-vinda ao Projeto Decole, ${data.name}!`,
    html: emailBase(`
      <div class="header">
        <div class="header-logo">
          <span class="header-logo-icon">✨</span>
          <span class="header-title">Projeto Decole</span>
        </div>
        <h1>Bem-vinda à sua transformação! 🚀</h1>
        <p>Você acabou de dar o passo mais importante da sua jornada</p>
      </div>
      <div class="body">
        <p class="greeting">Olá, ${data.name}! 💜</p>
        <p class="text">
          Ficamos muito felizes em ter você aqui no <strong>Projeto Decole</strong>!
          Você acabou de entrar para uma comunidade de mais de 3.000 mulheres que estão
          transformando suas vidas com saúde, prazer e autoestima.
        </p>

        <div class="highlight">
          <div class="highlight-title">🎯 Seus próximos passos</div>
          <ul class="steps">
            <li>
              <span class="step-num">1</span>
              <span>Preencha seu formulário de avaliação completo — nossa equipe vai analisar e montar seu plano personalizado</span>
            </li>
            <li>
              <span class="step-num">2</span>
              <span>Aguarde seu cardápio da Karine (em até 24h após o formulário)</span>
            </li>
            <li>
              <span class="step-num">3</span>
              <span>Acesse seu dashboard, registre seu peso inicial e comece a jornada!</span>
            </li>
          </ul>
        </div>

        <div style="text-align:center;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/onboarding" class="btn">
            Começar meu formulário →
          </a>
        </div>

        <div class="divider"></div>

        <div class="stat-grid">
          <div class="stat">
            <div class="stat-value">+3.000</div>
            <div class="stat-label">Mulheres transformadas</div>
          </div>
          <div class="stat">
            <div class="stat-value">4.9★</div>
            <div class="stat-label">Satisfação média</div>
          </div>
          <div class="stat">
            <div class="stat-value">-8.3kg</div>
            <div class="stat-label">Perda média</div>
          </div>
        </div>

        <p class="text" style="margin-top:24px;">
          Nossa equipe — a Karine (nutricionista), a Dra. Francinne (médica) e a Carolina —
          estão ansiosas para conhecer você e criar o plano perfeito para a sua vida!
        </p>

        <p class="text">
          Se tiver qualquer dúvida, responda este e-mail ou entre em contato via WhatsApp.
          Estamos sempre aqui! 💜
        </p>

        <p class="text">Com amor,<br/><strong>Equipe Projeto Decole</strong> 🌸</p>
      </div>
    `),
  };
}

/* ── 2. Onboarding Complete (to team) ── */
export function newPatientNotification(data: EmailData): { subject: string; html: string } {
  return {
    subject: `🆕 Nova paciente: ${data.name} — Perfil para análise`,
    html: emailBase(`
      <div class="header" style="background: linear-gradient(135deg, #7c3aed, #5b21b6);">
        <div class="header-logo">
          <span class="header-logo-icon">📋</span>
          <span class="header-title">Projeto Decole — Equipe</span>
        </div>
        <h1>Nova paciente para avaliar!</h1>
        <p>O formulário de onboarding foi preenchido</p>
      </div>
      <div class="body">
        <p class="greeting">Olá equipe! 👋</p>
        <p class="text">
          <strong>${data.name}</strong> acabou de completar o formulário de onboarding e está aguardando
          sua avaliação. Acesse a plataforma para ver os detalhes completos.
        </p>

        <div class="highlight">
          <div class="highlight-title">📊 Dados Principais</div>
          <ul class="steps">
            <li><span>👤</span> <strong>Nome:</strong> ${data.name}</li>
            <li><span>📧</span> <strong>Email:</strong> ${data.email}</li>
            <li><span>⚖️</span> <strong>Peso atual:</strong> ${data.weight || "—"} kg</li>
            <li><span>🎯</span> <strong>Objetivo:</strong> ${data.goal_weight || "—"} kg</li>
            <li><span>💎</span> <strong>Plano:</strong> ${data.plan || "Premium"}</li>
          </ul>
        </div>

        <div style="text-align:center;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/nutricionista" class="btn">
            Ver perfil completo →
          </a>
        </div>
      </div>
    `),
  };
}

/* ── 3. Diet Sent ── */
export function dietSentEmail(data: EmailData): { subject: string; html: string } {
  return {
    subject: `🥗 Seu cardápio personalizado chegou, ${data.name}!`,
    html: emailBase(`
      <div class="header">
        <div class="header-logo">
          <span class="header-logo-icon">🥗</span>
          <span class="header-title">Projeto Decole</span>
        </div>
        <h1>Seu cardápio está pronto! 🎉</h1>
        <p>A Karine preparou seu plano personalizado com muito carinho</p>
      </div>
      <div class="body">
        <p class="greeting">Boa notícia, ${data.name}! 💜</p>
        <p class="text">
          Sua nutricionista <strong>Karine</strong> acabou de enviar seu cardápio personalizado!
          Ele foi criado especialmente para você, levando em conta seus gostos,
          rotina e objetivos.
        </p>

        <div class="highlight">
          <div class="highlight-title">📋 O que você vai encontrar</div>
          <ul class="steps">
            <li><span>🌅</span> Café da manhã delicioso e nutritivo</li>
            <li><span>🥗</span> Almoço equilibrado com opções que você vai amar</li>
            <li><span>🍎</span> Lanches práticos para manter o metabolismo ativo</li>
            <li><span>🌙</span> Jantar leve e satisfatório</li>
            <li><span>🛒</span> Lista de compras semanal já incluída</li>
          </ul>
        </div>

        <div style="text-align:center;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/dieta" class="btn">
            Ver meu cardápio →
          </a>
        </div>

        <p class="text">
          <strong>Dica da Karine:</strong> "${data.nutritionistNote || "Siga o plano com carinho e lembre-se: pequenos passos todos os dias fazem toda a diferença! Você consegue! 💪"}"
        </p>
      </div>
    `),
  };
}

/* ── 4. Streak Motivation ── */
export function streakEmail(data: EmailData): { subject: string; html: string } {
  const streak = Number(data.streak) || 0;
  const isRisk = streak === 0;

  return {
    subject: isRisk
      ? `⚡ ${data.name}, não perca seu progresso!`
      : `🔥 ${streak} dias seguidos, ${data.name}! Você é incrível!`,
    html: emailBase(`
      <div class="header" style="background: linear-gradient(135deg, #f59e0b, #ef4444);">
        <div class="header-logo">
          <span class="header-logo-icon">🔥</span>
          <span class="header-title">Projeto Decole</span>
        </div>
        <h1>${isRisk ? "Não deixe sua chama apagar!" : `${streak} dias consecutivos!`}</h1>
        <p>${isRisk ? "Você está a 1 dia de perder seu streak" : "Você está arrasando na consistência!"}</p>
      </div>
      <div class="body">
        <p class="greeting">${isRisk ? `${data.name}, precisamos de você! 💪` : `Parabéns, ${data.name}! 🏆`}</p>
        ${isRisk
          ? `<p class="text">Notamos que você ainda não acessou a plataforma hoje. Não perca seu streak! Mesmo um pequeníssimo registro já conta. Beba um copo d'água agora e registre!</p>`
          : `<p class="text">Você completou <strong>${streak} dias consecutivos</strong> no Projeto Decole! Essa consistência é o que separa as pessoas que sonham das que transformam seus sonhos em realidade.</p>`
        }

        <div class="highlight">
          <div class="highlight-title">${isRisk ? "💡 O que fazer agora" : "🏆 Sua conquista"}</div>
          ${isRisk
            ? `<ul class="steps">
                <li><span>💧</span> Registre sua hidratação de hoje</li>
                <li><span>✅</span> Marque pelo menos 1 refeição como feita</li>
                <li><span>📝</span> Escreva algo na comunidade</li>
              </ul>`
            : `<div class="achievement">
                <span class="achievement-icon">🔥</span>
                <div>
                  <div class="achievement-title">Streak de ${streak} dias!</div>
                  <div class="achievement-desc">+${streak * 5} XP ganhos hoje</div>
                </div>
              </div>`
          }
        </div>

        <div style="text-align:center;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="btn">
            ${isRisk ? "Salvar meu streak →" : "Ver meu dashboard →"}
          </a>
        </div>
      </div>
    `),
  };
}

/* ── 5. Achievement Earned ── */
export function achievementEmail(data: EmailData): { subject: string; html: string } {
  return {
    subject: `🏆 Nova conquista desbloqueada: ${data.achievementTitle}!`,
    html: emailBase(`
      <div class="header" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
        <div class="header-logo">
          <span class="header-logo-icon">🏆</span>
          <span class="header-title">Projeto Decole</span>
        </div>
        <h1>Conquista desbloqueada! 🎉</h1>
        <p>Você acabou de ganhar uma nova medalha</p>
      </div>
      <div class="body">
        <p class="greeting">Incrível, ${data.name}! 🌟</p>
        <p class="text">
          Você acabou de desbloquear uma nova conquista! Isso é fruto do seu esforço
          e dedicação. Continue assim!
        </p>

        <div class="achievement" style="margin: 24px 0; padding: 20px 24px;">
          <span class="achievement-icon" style="font-size:40px;">${data.achievementIcon || "🏆"}</span>
          <div>
            <div class="achievement-title" style="font-size:18px;">${data.achievementTitle}</div>
            <div class="achievement-desc" style="font-size:14px;margin-top:4px;">${data.achievementDesc}</div>
            <div style="margin-top:8px;font-size:13px;font-weight:700;color:#d97706;">
              +${data.xpReward || 50} XP ganhos!
            </div>
          </div>
        </div>

        <div style="text-align:center;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/conquistas" class="btn">
            Ver minhas conquistas →
          </a>
        </div>

        <p class="text">Você está no caminho certo, ${data.name}. Cada passo conta! 💜</p>
      </div>
    `),
  };
}

/* ── 6. Weekly Progress Report ── */
export function weeklyProgressEmail(data: EmailData): { subject: string; html: string } {
  return {
    subject: `📊 Seu relatório semanal chegou, ${data.name}!`,
    html: emailBase(`
      <div class="header">
        <div class="header-logo">
          <span class="header-logo-icon">📊</span>
          <span class="header-title">Projeto Decole</span>
        </div>
        <h1>Sua semana em números 📈</h1>
        <p>Resumo do seu progresso nos últimos 7 dias</p>
      </div>
      <div class="body">
        <p class="greeting">Olá, ${data.name}! 💜</p>
        <p class="text">Aqui está seu resumo semanal. Veja o quanto você evoluiu!</p>

        <div class="stat-grid">
          <div class="stat">
            <div class="stat-value">${data.weightLost || "0"} kg</div>
            <div class="stat-label">Perdidos esta semana</div>
          </div>
          <div class="stat">
            <div class="stat-value">${data.streak || "0"} 🔥</div>
            <div class="stat-label">Dias de streak</div>
          </div>
          <div class="stat">
            <div class="stat-value">${data.workouts || "0"}</div>
            <div class="stat-label">Treinos feitos</div>
          </div>
        </div>

        <div class="highlight">
          <div class="highlight-title">💡 Destaque da semana</div>
          <p class="text" style="margin:0;">${data.highlight || "Você manteve consistência! Continue assim e os resultados virão cada vez mais rápido."}</p>
        </div>

        <div style="text-align:center;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/progresso" class="btn">
            Ver progresso completo →
          </a>
        </div>
      </div>
    `),
  };
}
