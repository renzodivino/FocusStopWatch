// Coloque este arquivo em: supabase/functions/strava-webhook/index.ts
//
// Depois de fazer o deploy, crie a subscription do webhook UMA VEZ com:
//
//   curl -X POST https://www.strava.com/api/v3/push_subscriptions \
//     -F client_id=SEU_CLIENT_ID \
//     -F client_secret=SEU_CLIENT_SECRET \
//     -F callback_url=https://<seu-projeto>.supabase.co/functions/v1/strava-webhook \
//     -F verify_token=escolha-um-token-secreto-aqui
//
// O Strava vai chamar essa URL com GET pra validar (respondemos o challenge)
// e depois com POST toda vez que houver atividade nova/atualizada.
//
// Variáveis de ambiente necessárias:
//   STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_VERIFY_TOKEN,
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const STRAVA_CLIENT_ID = Deno.env.get("STRAVA_CLIENT_ID")!;
const STRAVA_CLIENT_SECRET = Deno.env.get("STRAVA_CLIENT_SECRET")!;
const VERIFY_TOKEN = Deno.env.get("STRAVA_VERIFY_TOKEN")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

type Integration = {
  user_id: string;
  access_token: string;
  refresh_token: string;
  expires_at: string;
};

Deno.serve(async (req) => {
  if (req.method === "GET") {
    // Validação da subscription — o Strava chama isso uma vez ao criá-la.
    const url = new URL(req.url);
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge");

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return new Response(JSON.stringify({ "hub.challenge": challenge }), {
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response("Verificação inválida", { status: 403 });
  }

  if (req.method === "POST") {
    const event = await req.json();
    // Responde rápido (o Strava espera 200 em poucos segundos) e processa
    // em background — erros aqui só vão pro log, não voltam pro Strava.
    processEvent(event).catch((err) =>
      console.error("Erro processando evento do Strava:", err)
    );
    return new Response("EVENT_RECEIVED", { status: 200 });
  }

  return new Response("Método não suportado", { status: 405 });
});

async function processEvent(event: {
  object_type: string;
  object_id: number;
  aspect_type: string;
  owner_id: number;
}) {
  if (event.object_type !== "activity" || event.aspect_type !== "create") return;

  const { data: integration } = await supabase
    .from("integrations")
    .select("user_id, access_token, refresh_token, expires_at")
    .eq("provider", "strava")
    .eq("external_athlete_id", String(event.owner_id))
    .maybeSingle<Integration>();

  if (!integration) return; // atleta do Strava não está ligado a nenhum usuário nosso

  const accessToken = await ensureFreshToken(integration);

  const activityRes = await fetch(
    `https://www.strava.com/api/v3/activities/${event.object_id}`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  if (!activityRes.ok) return;

  const activity = await activityRes.json();
  const distanceKm = (activity.distance ?? 0) / 1000;

  await supabase.from("activities").insert({
    user_id: integration.user_id,
    type: mapStravaType(activity.type),
    source: "strava",
    value: distanceKm,
    external_id: String(activity.id),
    occurred_at: activity.start_date,
    metadata: {
      moving_time: activity.moving_time,
      strava_type: activity.type,
      name: activity.name,
    },
  });
  // A pontuação, o streak e as conquistas são calculados automaticamente
  // pelo trigger on_activity_insert — não precisa duplicar essa lógica aqui.
}

function mapStravaType(stravaType: string): string {
  if (stravaType === "Run") return "corrida";
  if (stravaType === "Ride") return "ciclismo";
  return "corrida"; // ajuste esse mapeamento pros tipos que fizerem sentido pra vocês
}

async function ensureFreshToken(integration: Integration): Promise<string> {
  const expiresAt = new Date(integration.expires_at).getTime();
  if (expiresAt - Date.now() > 5 * 60 * 1000) {
    return integration.access_token; // ainda válido por mais de 5 min
  }

  const res = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: STRAVA_CLIENT_ID,
      client_secret: STRAVA_CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: integration.refresh_token,
    }),
  });
  const data = await res.json();

  await supabase
    .from("integrations")
    .update({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: new Date(data.expires_at * 1000).toISOString(),
    })
    .eq("user_id", integration.user_id)
    .eq("provider", "strava");

  return data.access_token;
}
