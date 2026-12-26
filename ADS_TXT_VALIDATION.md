# ADS_TXT_VALIDATION.md — Validação do `/ads.txt`

> **Data**: 2026-12-26  
> **Endpoint dinâmico**: [`app/ads.txt/route.ts`](file:///c:/repositorios/afiliado-ml/app/ads.txt/route.ts) (`force-dynamic`, `Content-Type: text/plain; charset=utf-8`, `Cache-Control: public, max-age=3600`).

---

## 1. Comportamento Real Validado

| Cenário | Saída de `/ads.txt` | Status |
| :--- | :--- | :---: |
| Sem envs configuradas (atual) | Comentário explicativo (`# Crivo Certo — ads.txt ainda não configurado.`) — **nenhum ID falso publicado** | `TESTADO` |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-XXXXXXXXXXXXXXXX` | `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` | `TESTADO` |
| `ADS_TXT_EXTRA_LINES` com linhas Adsterra/outras aprovadas | Valida cada linha contra regex IAB (`dominio, id, DIRECT\|RESELLER[, cert_id]`), deduplica e ignora linhas inválidas | `TESTADO` |
| Ambos configurados simultaneamente | Mantém a linha do Google + linhas extras válidas sem duplicação | `TESTADO` |

---

## 2. Regras de Conformidade

- **Nunca** inclua IDs inventados ou de redes ainda não aprovadas.
- Ao aprovar a conta **Adsterra**, copie exatamente as linhas fornecidas pelo painel oficial da Adsterra e salve em `ADS_TXT_EXTRA_LINES` na Vercel (separadas por quebra de linha ou `|`).
- Ao aprovar o **Google AdSense**, defina `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` (formato exato `ca-pub-` + 16 dígitos).
- Não é necessário alterar código nem criar arquivo estático em `public/ads.txt` — o endpoint dinâmico reflete imediatamente as variáveis configuradas.
