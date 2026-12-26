# INDEXNOW_IMPLEMENTATION.md — Implementação do Protocolo Oficial IndexNow

> **Data**: 2026-12-26  
> **Protocolo**: [IndexNow](https://www.indexnow.org/) — endpoint oficial `POST https://api.indexnow.org/indexnow` (`Content-Type: application/json; charset=utf-8`, até `10.000` URLs por lote).  
> **Status**: **PRONTO TECNICAMENTE / PRONTO PARA CONFIGURAÇÃO** (`INDEXNOW_KEY` ainda não definida em produção — fail-closed, zero chave fictícia).

---

## 1. Arquivos Implementados

| Arquivo | Função |
| :--- | :--- |
| [`lib/seo/indexnow.ts`](file:///c:/repositorios/afiliado-ml/lib/seo/indexnow.ts) | Validação estrita de `INDEXNOW_KEY` (`8–128` chars `[a-zA-Z0-9-]`), filtragem de elegibilidade (mesmo host, sem query strings, sem `/admin`, `/api`, `/buscar`, deduplicação), timeout de `4.500ms`, modo `dryRun` e tratamento de HTTP `200/202/400/422/429`. |
| [`app/indexnow-key.txt/route.ts`](file:///c:/repositorios/afiliado-ml/app/indexnow-key.txt/route.ts) | Serve `INDEXNOW_KEY` em `text/plain; charset=utf-8` na raiz (`/indexnow-key.txt`, permitido no `robots.txt` e excluído do `sitemap.xml`). Retorna **HTTP 404** quando `INDEXNOW_KEY` não está configurada. |
| [`app/api/admin/indexnow/route.ts`](file:///c:/repositorios/afiliado-ml/app/api/admin/indexnow/route.ts) | Endpoint administrativo (`POST`, protegido por `isAdminAuthenticated()` + Zod) para submissões controladas. Não vaza o valor da chave na resposta. |
| [`scripts/seo-indexnow-submit.ts`](file:///c:/repositorios/afiliado-ml/scripts/seo-indexnow-submit.ts) | CLI oficial via `npm run seo:indexnow` (aceita `--dry-run` e `--urls=url1,url2`). |
| [`tests/indexnow.test.ts`](file:///c:/repositorios/afiliado-ml/tests/indexnow.test.ts) | 3 testes cobrindo fail-closed, filtragem/deduplicação e payload oficial `dry_run`. |

---

## 2. Como Ativar Após o Deploy na Vercel

1. Gere uma chave aleatória (ex.: 32 caracteres hexadecimais — nunca versione no Git).
2. Configure na Vercel (Environment Variables):
   ```env
   NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br
   INDEXNOW_KEY=<sua-chave-de-32-chars>
   ```
3. Faça redeploy e valide `https://seu-dominio.com.br/indexnow-key.txt` (deve retornar HTTP `200` com a chave exata).
4. Teste primeiro sem enviar:
   ```powershell
   npm run seo:indexnow -- --dry-run
   ```
5. Envie URLs recém-publicadas ou atualizadas:
   ```powershell
   npm run seo:indexnow -- --urls=https://seu-dominio.com.br/casa-e-cozinha/melhores-air-fryers
   ```

> **Lembrete oficial**: HTTP `200`/`202` confirma apenas o **recebimento** da notificação pelo mecanismo participante — não garante indexação imediata nem posicionamento. Evite reenviar URLs sem alteração real.
