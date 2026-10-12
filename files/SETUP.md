# Setup — Dashboard Gamificado

## 1. Rodar a migração

```bash
supabase migration new gamification_schema   # se ainda não tiver o arquivo
# copie o conteúdo de 0001_gamification_schema.sql pro arquivo gerado
supabase db push
```

## 2. Variáveis de ambiente (Edge Functions)

```bash
supabase secrets set STRAVA_CLIENT_ID=xxx
supabase secrets set STRAVA_CLIENT_SECRET=xxx
supabase secrets set STRAVA_VERIFY_TOKEN=escolha-algo-secreto
supabase secrets set APP_REDIRECT_URL=https://seusite.com/#app/configuracoes
supabase secrets set CHESSCOM_USER_AGENT="focus-app/1.0 (contato@seudominio.com)"
```

`SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` já existem automaticamente dentro de qualquer Edge Function — não precisa configurar.

## 3. Deploy das funções

Mova cada arquivo pra dentro de uma pasta com `index.ts`:

```
supabase/functions/strava-oauth-callback/index.ts
supabase/functions/strava-webhook/index.ts
supabase/functions/chesscom-sync/index.ts
```

```bash
supabase functions deploy strava-oauth-callback
supabase functions deploy strava-webhook
supabase functions deploy chesscom-sync
```

## 4. Registrar o app no Strava

Em https://www.strava.com/settings/api, crie um app e anote `client_id`/`client_secret`. O "Authorization Callback Domain" deve ser o domínio do seu projeto Supabase (sem `https://`), ex: `xxxxx.supabase.co`.

No frontend, o botão "Conectar Strava" deve levar pra:

```
https://www.strava.com/oauth/authorize
  ?client_id=SEU_CLIENT_ID
  &redirect_uri=https://xxxxx.supabase.co/functions/v1/strava-oauth-callback
  &response_type=code
  &scope=activity:read_all
  &state=<token assinado identificando o usuário>
```

## 5. Criar a subscription do webhook (uma vez só)

```bash
curl -X POST https://www.strava.com/api/v3/push_subscriptions \
  -F client_id=SEU_CLIENT_ID \
  -F client_secret=SEU_CLIENT_SECRET \
  -F callback_url=https://xxxxx.supabase.co/functions/v1/strava-webhook \
  -F verify_token=o-mesmo-valor-de-STRAVA_VERIFY_TOKEN
```

## 6. Agendar o sync do Chess.com

No painel do Supabase: **Edge Functions → chesscom-sync → Schedule** e configure algo como `0 */6 * * *` (a cada 6h). Alternativa via `pg_cron` + `pg_net`, se preferir manter tudo em SQL.

Pra conectar um usuário ao Chess.com, basta gravar o username dele direto:

```sql
insert into public.integrations (user_id, provider, external_username)
values ('<uuid-do-usuario>', 'chess_com', 'nomeDoUsuario');
```

Não precisa de OAuth — é dado público.

## 7. Sobre o Hero.tsx

- Importa `./Hero.css` — ajuste os tokens de cor no topo do arquivo se vocês já tiverem uma paleta definida em outro lugar.
- Assume que `gsap` já está instalado (o site já usa GSAP, segundo a descrição do projeto).
- O mostrador circular no hero é uma versão simplificada em SVG só pra essa seção; se preferir usar o componente real `<TimerDial />` do app, é só trocar o bloco do `<svg className="hero-dial">` pela sua importação.
