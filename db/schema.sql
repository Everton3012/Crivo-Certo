-- =============================================================================
-- Afiliados ML — Blueprint PostgreSQL (Supabase / Neon) — Fase Pós-MVP (P2)
-- =============================================================================
-- O MVP atual utiliza módulos TypeScript validados por Zod em data/*.ts
-- versionados no Git (custo zero, SSG rápido e compatível com Vercel).
-- Este schema documenta a migração futura sem perdas caso múltiplos editores
-- precisem persistir produtos, links e histórico fora do Git.

CREATE TABLE IF NOT EXISTS categorias (
  slug TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  descricao_curta TEXT NOT NULL,
  descricao_seo TEXT NOT NULL,
  icone TEXT NOT NULL,
  destaque_home BOOLEAN NOT NULL DEFAULT FALSE,
  ordem INTEGER NOT NULL DEFAULT 1,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS lojas (
  id TEXT PRIMARY KEY, -- mercadolivre | shopee | amazon | magalu
  nome TEXT NOT NULL,
  nome_curto TEXT NOT NULL,
  cta_label TEXT NOT NULL,
  dominio_principal TEXT NOT NULL,
  dominios_permitidos TEXT[] NOT NULL,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS produtos (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  marca TEXT NOT NULL,
  modelo TEXT NOT NULL,
  categoria_slug TEXT NOT NULL REFERENCES categorias(slug),
  resumo TEXT NOT NULL,
  ideal_para TEXT NOT NULL,
  especificacoes JSONB NOT NULL DEFAULT '[]'::jsonb,
  destaques_curtos TEXT[] NOT NULL DEFAULT '{}',
  pros TEXT[] NOT NULL DEFAULT '{}',
  contras TEXT[] NOT NULL DEFAULT '{}',
  imagem_url TEXT,
  imagem_alt TEXT,
  fonte_especificacoes TEXT NOT NULL,
  origem TEXT NOT NULL DEFAULT 'manual', -- manual | csv_import | shopee_open_api | mercadolivre_commercial_api
  atualizado_em DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS ofertas_afiliados (
  id BIGSERIAL PRIMARY KEY,
  produto_id TEXT NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  loja_id TEXT NOT NULL REFERENCES lojas(id),
  termo_busca TEXT NOT NULL,
  url_original TEXT,
  url_afiliado TEXT,
  status_link TEXT NOT NULL CHECK (status_link IN ('afiliado_configurado', 'busca_oficial_pendente', 'inativo')),
  verificado_em TIMESTAMPTZ,
  observacao TEXT,
  UNIQUE (produto_id, loja_id)
);

CREATE TABLE IF NOT EXISTS rankings (
  id TEXT PRIMARY KEY,
  categoria_slug TEXT NOT NULL REFERENCES categorias(slug),
  slug TEXT NOT NULL,
  titulo TEXT NOT NULL,
  titulo_seo TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  subtitulo TEXT NOT NULL,
  query_referencia TEXT NOT NULL,
  palavra_chave_principal TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('rascunho', 'em_revisao', 'publicado', 'arquivado')),
  destaque_home BOOLEAN NOT NULL DEFAULT FALSE,
  publicado_em DATE NOT NULL,
  atualizado_em DATE NOT NULL,
  introducao JSONB NOT NULL DEFAULT '[]'::jsonb,
  criterios_selecao JSONB NOT NULL DEFAULT '[]'::jsonb,
  nota_metodologia TEXT NOT NULL,
  colunas_comparativo TEXT[] NOT NULL DEFAULT '{}',
  faq JSONB NOT NULL DEFAULT '[]'::jsonb,
  conclusao JSONB NOT NULL DEFAULT '[]'::jsonb,
  UNIQUE (categoria_slug, slug)
);

CREATE TABLE IF NOT EXISTS ranking_itens (
  id BIGSERIAL PRIMARY KEY,
  ranking_id TEXT NOT NULL REFERENCES rankings(id) ON DELETE CASCADE,
  produto_id TEXT NOT NULL REFERENCES produtos(id),
  posicao INTEGER NOT NULL CHECK (posicao >= 1),
  selo_perfil TEXT NOT NULL,
  nota_editorial TEXT NOT NULL,
  UNIQUE (ranking_id, posicao),
  UNIQUE (ranking_id, produto_id)
);

CREATE TABLE IF NOT EXISTS guias (
  slug TEXT PRIMARY KEY,
  categoria_slug TEXT NOT NULL REFERENCES categorias(slug),
  titulo TEXT NOT NULL,
  titulo_seo TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  resumo TEXT NOT NULL,
  tempo_leitura_min INTEGER NOT NULL DEFAULT 5,
  status TEXT NOT NULL CHECK (status IN ('rascunho', 'em_revisao', 'publicado', 'arquivado')),
  conteudo JSONB NOT NULL DEFAULT '{}'::jsonb,
  publicado_em DATE NOT NULL,
  atualizado_em DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS comparativos (
  slug TEXT PRIMARY KEY,
  categoria_slug TEXT NOT NULL REFERENCES categorias(slug),
  titulo TEXT NOT NULL,
  titulo_seo TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  resumo TEXT NOT NULL,
  opcao_a_nome TEXT NOT NULL,
  opcao_b_nome TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('rascunho', 'em_revisao', 'publicado', 'arquivado')),
  conteudo JSONB NOT NULL DEFAULT '{}'::jsonb,
  publicado_em DATE NOT NULL,
  atualizado_em DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS historico_atualizacoes (
  id BIGSERIAL PRIMARY KEY,
  entidade TEXT NOT NULL, -- produto | oferta | ranking | guia | comparativo | cron
  entidade_id TEXT NOT NULL,
  acao TEXT NOT NULL,
  origem TEXT NOT NULL,
  detalhes JSONB NOT NULL DEFAULT '{}'::jsonb,
  registrado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_produtos_categoria ON produtos(categoria_slug);
CREATE INDEX IF NOT EXISTS idx_ofertas_status ON ofertas_afiliados(status_link);
CREATE INDEX IF NOT EXISTS idx_rankings_status ON rankings(status, categoria_slug);
CREATE INDEX IF NOT EXISTS idx_historico_data ON historico_atualizacoes(registrado_em DESC);
