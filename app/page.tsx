"use client";
import { FormEvent, useState } from "react";

export default function Page() {
  const [isLoading, setIsLoading] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setOk(null);
    setErr(null);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, source: "landing-costas-sem-dor" }),
      });
      if (!res.ok) throw new Error("Falha ao enviar");
      setOk("Inscri??o confirmada! Enviamos as pr?ximas etapas por e-mail.");
      (e.currentTarget as HTMLFormElement).reset();
    } catch (error) {
      setErr("N?o foi poss?vel enviar. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <header className="container hero">
        <div>
          <span className="badge">Nova edi??o ? Vagas limitadas</span>
          <h1 className="h1">
            Desafio <span className="grad">Costas Sem Dor</span>
          </h1>
          <p className="sub">
            Alivie dores nas costas em poucos dias com aulas r?pidas, seguras e
            progressivas, inspiradas em yoga terap?utica e mobilidade. Sem
            equipamentos, em casa, no seu ritmo.
          </p>
          <form onSubmit={onSubmit} className="card" style={{ padding: 16 }}>
            <div className="cta">
              <input
                className="input"
                type="text"
                name="name"
                placeholder="Seu nome"
                required
                aria-label="Seu nome"
              />
              <input
                className="input"
                type="email"
                name="email"
                placeholder="Seu melhor e-mail"
                required
                aria-label="Seu melhor e-mail"
              />
              <button className="button" disabled={isLoading}>
                {isLoading ? "Enviando?" : "Quero participar"}
              </button>
            </div>
            <p className="form-note">100% online ? Aulas curtas ? M?todo seguro</p>
            {ok && (
              <p style={{ color: "var(--ok)", marginTop: 8, fontWeight: 600 }}>
                {ok}
              </p>
            )}
            {err && (
              <p style={{ color: "#fca5a5", marginTop: 8, fontWeight: 600 }}>
                {err}
              </p>
            )}
          </form>
          <div className="kpis">
            <div className="kpi"><strong>7 dias</strong><br/>rota simples, passo a passo</div>
            <div className="kpi"><strong>10?15 min</strong><br/>por sess?o, no seu ritmo</div>
            <div className="kpi"><strong>+12 mil</strong><br/>alunos satisfeitos</div>
          </div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div
            style={{
              aspectRatio: "4/3",
              borderRadius: 12,
              background:
                "radial-gradient(60% 60% at 70% 20%, rgba(124,92,255,.35), transparent 60%), radial-gradient(70% 60% at 10% 80%, rgba(75,224,194,.25), transparent 60%), #0f1638",
              border: "1px solid rgba(255,255,255,.08)",
              display: "grid",
              placeItems: "center",
              color: "var(--muted)",
              textAlign: "center",
              padding: 16,
              fontSize: 14,
            }}
          >
            V?deo-aulas guiadas + libera??o miofascial + mobilidade + alongamentos
            direcionados. M?todo progressivo para aliviar tens?o e fortalecer a
            base do tronco.
          </div>
          <ul style={{ marginTop: 16, paddingLeft: 18, color: "var(--muted)" }}>
            <li>Rotina pr?tica, sem equipamentos</li>
            <li>Suporte por e-mail durante o desafio</li>
            <li>B?nus: checklist de postura no dia a dia</li>
          </ul>
        </div>
      </header>

      <main className="container">
        <section className="section">
          <h2 style={{ marginTop: 0 }}>Por que suas costas doem?</h2>
          <div className="grid-3">
            <div className="item">
              <h3>Postura prolongada</h3>
              <p>
                Horas sentado(a) reduzem a circula??o, encurtam cadeias
                musculares e sobrecarregam a lombar.
              </p>
            </div>
            <div className="item">
              <h3>Falta de mobilidade</h3>
              <p>
                Sem movimento inteligente, a coluna perde fluidez e pequenas
                tarefas viram gatilhos de dor.
              </p>
            </div>
            <div className="item">
              <h3>Descompasso for?a x alongamento</h3>
              <p>
                Fortalecer o core e alongar regi?es encurtadas devolve suporte e
                leveza ao seu dia.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 style={{ marginTop: 0 }}>Como o Desafio funciona</h2>
          <div className="grid-3">
            <div className="item">
              <h3>Dia 1?2: Libere tens?es</h3>
              <p>
                T?cnicas suaves de respira??o e libera??o miofascial para reduzir
                a dor e preparar o corpo.
              </p>
            </div>
            <div className="item">
              <h3>Dia 3?5: Mobilidade inteligente</h3>
              <p>
                Sequ?ncias guiadas para soltar quadris, coluna tor?cica e
                isquiotibiais.
              </p>
            </div>
            <div className="item">
              <h3>Dia 6?7: Fortale?a o core</h3>
              <p>
                Estabilidade profunda para sustentar a coluna e prevenir
                reca?das.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 style={{ marginTop: 0 }}>Resultados que voc? pode esperar</h2>
          <div className="grid-3">
            <div className="item"><h3>Menos dor</h3><p>Redu??o percept?vel de rigidez e inc?modo lombar.</p></div>
            <div className="item"><h3>Mais leveza</h3><p>Movimentos do dia a dia com mais fluidez.</p></div>
            <div className="item"><h3>Postura na pr?tica</h3><p>Checklist simples para trabalhar e dormir melhor.</p></div>
          </div>
        </section>

        <section className="section">
          <h2 style={{ marginTop: 0 }}>O que os alunos dizem</h2>
          <div className="testis">
            <div className="item"><p>?Em uma semana voltei a caminhar sem dor. As aulas s?o curtas e eficientes.?</p><strong>Marina S.</strong></div>
            <div className="item"><p>?Aprendi a respirar e me alongar do jeito certo. Dormi melhor no 3? dia.?</p><strong>Paulo R.</strong></div>
            <div className="item"><p>?Sigo fazendo as sequ?ncias de manuten??o. Minha lombar agradece!?</p><strong>Ana C.</strong></div>
          </div>
        </section>

        <section className="section card" style={{ padding: 24 }}>
          <h2 style={{ marginTop: 0 }}>Pronto(a) para come?ar?</h2>
          <p className="sub" style={{ margin: 0 }}>
            Inscreva-se gratuitamente para receber o plano de 7 dias e o v?deo de
            aquecimento. Vagas limitadas nesta edi??o.
          </p>
          <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
            <div className="cta">
              <input className="input" type="text" name="name" placeholder="Seu nome" required />
              <input className="input" type="email" name="email" placeholder="Seu melhor e-mail" required />
              <button className="button" disabled={isLoading}>{isLoading ? "Enviando?" : "Quero meu acesso"}</button>
            </div>
          </form>
          <p className="form-note">Sem spam. Voc? pode sair quando quiser.</p>
        </section>

        <section className="section">
          <h2 style={{ marginTop: 0 }}>Perguntas frequentes</h2>
          <div className="faq">
            <details>
              <summary>? seguro para quem sente dor?</summary>
              <p>
                Sim. As sequ?ncias s?o progressivas e com alternativas suaves.
                Caso sinta desconforto al?m do toler?vel, pause e procure
                orienta??o m?dica.
              </p>
            </details>
            <details>
              <summary>Preciso de equipamentos?</summary>
              <p>N?o. Um colchonete ou tapete j? funciona.</p>
            </details>
            <details>
              <summary>Quanto tempo por dia?</summary>
              <p>Entre 10 e 15 minutos por sess?o.</p>
            </details>
            <details>
              <summary>Tenho h?rnia de disco. Posso fazer?</summary>
              <p>
                Consulte seu m?dico. Dentro do desafio h? varia??es gentis e
                instru??es para respeitar limites.
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <p>? {new Date().getFullYear()} YogaFitness ? Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
