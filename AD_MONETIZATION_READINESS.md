# AD_MONETIZATION_READINESS.md — Estratégia de Monetização Display (Dia 1 + AdSense Futuro)

> **Data**: 2026-12-26  
> **Política**: receita exclusiva via **Afiliados** + **Publicidade de exibição** (zero campanhas pagas do Google Ads).

---

## 1. Rede Alternativa Escolhida para o Dia 1: **Adsterra (Display & Native)**

| Critério | **Adsterra (Escolhida)** | Monetag (Avaliada — Não Ativada) | Google AdSense (Futuro) |
| :--- | :--- | :--- | :--- |
| Mínimo de tráfego | **Sem mínimo** (aprovável para portais novos) | Sem mínimo | Exige histórico/autoridade/qualidade rigorosa |
| Formatos compatíveis com UX editorial | **Display Banner** e **Native Banner** (IAB / in-feed) | Foco principal em Popunder, Push, Vignette e MultiTag | Blocos responsivos manuais de alta qualidade |
| Popunders / Redirects / Push | **Bloqueados no código** (`ADSTERRA_BLOCKED_FORMATS`) | Core do modelo comercial (MultiTag mistura popunder/push) | Não aplicável |
| Risco de prejudicar afiliados/SEO | Baixo (somente Display/Native rotulados e separados) | **Alto** (MultiTag/SmartLinks conflitam com CTAs de afiliados) | Muito baixo |
| Compatibilidade Next.js / Vercel | Total via script assíncrono isolado | Exige `sw.js` na raiz para Push/MultiTag | Total via `next/script` |
| Decisão | **1ª alternativa preparada** (`lib/ads/engine.ts`) | **Não ativada** (reserva apenas se necessário) | **Preparada para aprovação futura** |

> **PropellerAds**: não recomendada no MVP pelo mesmo motivo de UX (formatos intrusivos prejudicam confiança e conversão de afiliados).

---

## 2. Arquitetura Implementada (`lib/ads/engine.ts`)

- **Exclusividade mútua estrita**: `getActiveAdNetwork()` permite **apenas 1 rede ativa por vez** (`"none" | "adsterra" | "adsense"`), impedindo competição de scripts e lentidão.
- **Consentimento obrigatório (LGPD)**: tanto `AdSenseScript` quanto `AdSlot` (Adsterra e AdSense) só injetam scripts quando `preferences.advertising === true` em `localStorage["afiliados_ml_consent_v1"]`.
- **Fail-closed & Fallback seguro**: sem credenciais válidas ou com erro/adblock, `AdSlot` retorna `null` e o conteúdo segue 100% funcional.
- **Allowlist HTTPS Adsterra**: `isAllowedAdsterraScriptUrl()` bloqueia HTTP e domínios não autorizados; chave Display validada em 32 hex chars; container Native validado por regex.
- **Separação visual**: rótulo `"Publicidade"`, borda neutra, margem `my-8` e `minHeightClass` para proteger **CLS ≤ 0,1**.

---

## 3. Posicionamento Conservador de Lançamento (`NEXT_PUBLIC_AD_DENSITY=launch`)

| `slotKey` | Página | Ativo no Dia 1 (`launch`)? | Ativo em `full`? | Observação |
| :--- | :--- | :---: | :---: | :--- |
| `home_mid` | Home | **Sim (1)** | Sim | Discreto entre blocos editoriais |
| `home_feed` | Home | Não | Sim | Evita 2 banners na Home no lançamento |
| `category_mid` | Categorias | **Sim (1)** | Sim | Intermediário após destaques |
| `ranking_top` | Rankings | Não | Sim | Prioriza decisão rápida de compra |
| `ranking_infeed` | Rankings | Não | Sim | Não interrompe recomendações |
| `ranking_bottom` | Rankings | **Sim (1)** | Sim | Após comparativo e antes do FAQ |
| `article_inarticle` | Guias / Formatos | **Sim (1)** | Sim | Entre seções naturais de leitura |
| `sidebar` | Guias / Formatos (`lg+`) | **Sim (1)** | Sim | Desktop sticky, oculto no mobile |

- **Zero anúncios** em páginas institucionais/legais, `/admin`, `/buscar`, `404` e `error`.
- **Páginas de produtos/comparações**: priorizam botões de afiliados (`499/500` ML + Amazon + Magalu).

---

## 4. Variáveis para Ativar Adsterra (Após Aprovação Oficial)

```env
NEXT_PUBLIC_AD_NETWORK=adsterra
NEXT_PUBLIC_AD_DENSITY=launch
NEXT_PUBLIC_ADSTERRA_ENABLED=true
NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY=<chave-hex-32-chars-oficial>
NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL=https://www.highperformanceformat.com/.../invoke.js
NEXT_PUBLIC_ADSTERRA_DISPLAY_WIDTH=728
NEXT_PUBLIC_ADSTERRA_DISPLAY_HEIGHT=90
NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID=container-<id-oficial>
NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL=https://pl2.highperformanceformat.com/.../invoke.js
ADS_TXT_EXTRA_LINES=<linha-oficial-fornecida-pela-adsterra>
```

> **Quando o Google AdSense for aprovado**: altere `NEXT_PUBLIC_AD_NETWORK=adsense`, `NEXT_PUBLIC_ADSTERRA_ENABLED=false`, `NEXT_PUBLIC_ADSENSE_ENABLED=true` e preencha `ca-pub-*` + Slot IDs reais. Nenhum código de página precisa ser alterado.
