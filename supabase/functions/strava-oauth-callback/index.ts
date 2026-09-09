// Coloque este arquivo em: supabase/functions/strava-oauth-callback/index.ts
//
// Fluxo:
// 1. No frontend, o botão "Conectar Strava" leva o usuário pra:
//    https://www.strava.com/oauth/authorize
//      ?client_id=SEU_CLIENT_ID
//      &redirect_uri=https://<seu-projeto>.supabase.co/functions/v1/strava-oauth-callback
//      &response_type=code
//      &scope=activity:read_all
//      &state=<token assinado identificando o usuário — ver nota abaixo>
// 2. O Strava redireciona de volta pra esta função com ?code=...&state=...
// 3. Esta função troca o code por tokens e salva em `integrations`.
//
// Variáveis de ambiente necessárias (supabase secrets set):
//   STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, SUPABASE_URL,
//   SUPABASE_SERVICE_ROLE_KEY, APP_REDIRECT_URL

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const STRAVA_CLIENT_ID = Deno.env.get("STRAVA_CLIENT_ID")!;
const STRAVA_CLIENT_SECRET = Deno.env.get("STRAVA_CLIENT_SECRET")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const APP_REDIRECT_URL =
  Deno.env.get("APP_REDIRECT_URL") ?? "http://localhost:5173/#app/configuracoes";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const oauthError = url.searchParams.get("error");

  if (oauthError) {
    return redirect(`${APP_REDIRECT_URL}?integracao=strava&status=negado`);
  }
  if (!code || !state) {
    return new Response("Faltam parâmetros 'code' ou 'state'.", { status: 400 });
  }

  // NOTA DE SEGURANÇA: aqui tratamos 'state' como o user_id diretamente,
  // só pra deixar o exemplo legível. Em produção, gere 'state' como um
  // token assinado (JWT curto ou HMAC) ao iniciar o fluxo, e valide a
  // assinatura aqui antes de confiar no user_id — sem isso, alguém
  // poderia forjar o 'state' e conectar o Strava dela na conta de outra
  // pessoa.
  const userId = state;

  const tokenResponse = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: STRAVA_CLIENT_ID,
      client_secret: STRAVA_CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
    }),
  });

  if (!tokenResponse.ok) {
    console.error("Falha ao trocar code por token:", await tokenResponse.text());
    return redirect(`${APP_REDIRECT_URL}?integracao=strava&status=erro`);
  }

  const tokenData = await tokenResponse.json();
  // tokenData: { access_token, refresh_token, expires_at, athlete: { id, ... } }

  const { error: dbError } = await supabase.from("integrations").upsert({
    user_id: userId,
    provider: "strava",
    external_athlete_id: String(tokenData.athlete?.id ?? ""),
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token,
    expires_at: new Date(tokenData.expires_at * 1000).toISOString(),
  });

  if (dbError) {
    console.error("Falha ao salvar integração:", dbError);
    return redirect(`${APP_REDIRECT_URL}?integracao=strava&status=erro`);
  }

  return redirect(`${APP_REDIRECT_URL}?integracao=strava&status=conectado`);
});

function redirect(location: string) {
  return new Response(null, { status: 302, headers: { Location: location } });
}
