// Coloque este arquivo em: supabase/functions/chesscom-sync/index.ts
//
// O Chess.com não tem webhook, então essa função roda por agendamento
// (cron). No painel do Supabase: Edge Functions > chesscom-sync > Schedule,
// ou via pg_cron chamando a URL da função a cada X horas.
//
// Pré-requisito: quando o usuário conecta o Chess.com nas Configurações,
// grave o username dele direto na tabela `integrations`
// (provider = 'chess_com', external_username = 'nomeDoUsuario') —
// não precisa de OAuth, é dado público.
//
// Variáveis de ambiente necessárias:
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CHESSCOM_USER_AGENT
//   (o Chess.com exige um User-Agent identificável, senão retorna 403)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const USER_AGENT =
  Deno.env.get("CHESSCOM_USER_AGENT") ?? "focus-app/1.0 (contato@seudominio.com)";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// O Chess.com não devolve duração exata de partidas rápidas/blitz/bullet
// nesse endpoint — usamos uma estimativa por time_class. Ajuste à vontade.
const ESTIMATED_MINUTES: Record<string, number> = {
  bullet: 3,
  blitz: 10,
  rapid: 25,
  daily: 0, // correspondência: não entra na pontuação por tempo
};

Deno.serve(async () => {
  const { data: integrations, error } = await supabase
    .from("integrations")
    .select("user_id, external_username")
    .eq("provider", "chess_com");

  if (error) {
    return new Response(`Erro lendo integrações: ${error.message}`, { status: 500 });
  }

  const results = [];
  for (const integration of integrations ?? []) {
    if (!integration.external_username) continue;
    try {
      const novas = await syncUser(integration.user_id, integration.external_username);
      results.push({ user_id: integration.user_id, novas_partidas: novas });
    } catch (err) {
      console.error(`Falha ao sincronizar ${integration.external_username}:`, err);
    }
  }

  return new Response(
    JSON.stringify({ sincronizados: results.length, resultados: results }),
    { headers: { "Content-Type": "application/json" } }
  );
});

async function syncUser(userId: string, username: string): Promise<number> {
  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");

  const res = await fetch(
    `https://api.chess.com/pub/player/${username.toLowerCase()}/games/${yyyy}/${mm}`,
    { headers: { "User-Agent": USER_AGENT } }
  );

  if (!res.ok) {
    if (res.status === 404) return 0; // sem partidas nesse mês ainda
    throw new Error(`Chess.com respondeu ${res.status}`);
  }

  const { games } = await res.json();
  let inserted = 0;

  for (const game of games ?? []) {
    if (game.rules !== "chess") continue; // pula variantes (chess960 etc), se não interessar

    const isWhite = game.white.username.toLowerCase() === username.toLowerCase();
    const result = isWhite ? game.white.result : game.black.result;
    const minutes = ESTIMATED_MINUTES[game.time_class as string] ?? 10;

    const { error: insertError } = await supabase.from("activities").insert({
      user_id: userId,
      type: "xadrez",
      source: "chess_com",
      value: minutes,
      external_id: game.url,
      occurred_at: new Date(game.end_time * 1000).toISOString(),
      metadata: {
        time_class: game.time_class,
        result,
        opponent: isWhite ? game.black.username : game.white.username,
      },
    });

    // erro aqui normalmente é a constraint de duplicidade (já sincronizado antes) — ok ignorar
    if (!insertError) inserted++;
  }

  return inserted;
}
