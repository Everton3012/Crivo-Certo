-- =============================================================================
-- Crivo Certo — Blueprint PostgreSQL Universal (Supabase / Neon) — Fase P2
-- =============================================================================
-- O MVP atual utiliza módulos TypeScript validados por Zod em data/*.ts
-- versionados no Git (custo zero, SSG rápido e compatível com Vercel).
-- Este schema não-destrutivo prepara a plataforma para escalar de 100 até
-- 50.000+ produtos com taxonomia universal, níveis contextuais por tipo,
-- atributos dinâmicos estruturados, variantes e ofertas multilojas.

-- 1. TAXONOMIA UNIVERSAL (Departamento -> Categoria -> Subcategoria -> Tipo -> Família)
CREATE TABLE IF NOT EXISTS departamentos (
  slug TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  descricao_curta TEXT NOT NULL,
  descricao_seo TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ativo', 'em_expansao', 'arquivado')) DEFAULT 'em_expansao',
  ordem INTEGER NOT NULL DEFAULT 1,
  subcategorias_planejadas TEXT[] NOT NULL DEFAULT '{}',
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categorias (
  slug TEXT PRIMARY KEY,
  departamento_slug TEXT REFERENCES departamentos(slug),
  nome TEXT NOT NULL,
  descricao_curta TEXT NOT NULL,
  descricao_seo TEXT NOT NULL,
  icone TEXT NOT NULL,
  destaque_home BOOLEAN NOT NULL DEFAULT FALSE,
  ordem INTEGER NOT NULL DEFAULT 1,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subcategorias (
  slug TEXT PRIMARY KEY,
  departamento_slug TEXT NOT NULL REFERENCES departamentos(slug),
  categoria_slug TEXT REFERENCES categorias(slug),
  nome TEXT NOT NULL,
  descricao TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ativo', 'em_expansao', 'arquivado')) DEFAULT 'em_expansao',
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tipos_produto (
  slug TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  nome_plural TEXT NOT NULL,
  departamento_slug TEXT NOT NULL REFERENCES departamentos(slug),
  categoria_slug TEXT REFERENCES categorias(slug),
  subcategoria_slug TEXT REFERENCES subcategorias(slug),
  descricao TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ativo', 'em_expansao', 'arquivado')) DEFAULT 'em_expansao',
  criterios_comparacao TEXT[] NOT NULL DEFAULT '{}',
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS familias_produto (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  nome TEXT NOT NULL,
  marca TEXT NOT NULL,
  tipo_produto_slug TEXT NOT NULL REFERENCES tipos_produto(slug),
  descricao TEXT
);

-- 2. NÍVEIS CONTEXTUAIS CONFIGURÁVEIS POR TIPO DE PRODUTO
CREATE TABLE IF NOT EXISTS niveis_produto (
  id BIGSERIAL PRIMARY KEY,
  tipo_produto_slug TEXT NOT NULL REFERENCES tipos_produto(slug) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  rotulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  ordem INTEGER NOT NULL DEFAULT 1,
  criterio_verificavel TEXT NOT NULL,
  UNIQUE (tipo_produto_slug, slug)
);

-- 3. DEFINIÇÕES DE ATRIBUTOS DINÂMICOS POR TIPO DE PRODUTO
CREATE TABLE IF NOT EXISTS definicoes_atributo (
  id BIGSERIAL PRIMARY KEY,
  tipo_produto_slug TEXT NOT NULL REFERENCES tipos_produto(slug) ON DELETE CASCADE,
  codigo TEXT NOT NULL,
  rotulo TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('numero', 'enum', 'booleano', 'texto')),
  unidade TEXT,
  opcoes_permitidas TEXT[],
  filtravel BOOLEAN NOT NULL DEFAULT TRUE,
  comparavel BOOLEAN NOT NULL DEFAULT TRUE,
  ordem_comparacao INTEGER NOT NULL DEFAULT 1,
  UNIQUE (tipo_produto_slug, codigo)
);

-- 4. LOJAS PARCEIRAS (MERCHANTS)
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

-- 5. PRODUTOS + CLASSIFICAÇÃO MULTIDIMENSIONAL + VARIANTES + ATRIBUTOS
CREATE TABLE IF NOT EXISTS produtos (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  marca TEXT NOT NULL,
  modelo TEXT NOT NULL,
  departamento_slug TEXT REFERENCES departamentos(slug),
  categoria_slug TEXT NOT NULL REFERENCES categorias(slug),
  subcategoria_slug TEXT REFERENCES subcategorias(slug),
  tipo_produto_slug TEXT REFERENCES tipos_produto(slug),
  familia_id BIGINT REFERENCES familias_produto(id),
  nivel_contextual_slug TEXT,
  faixa_mercado TEXT CHECK (faixa_mercado IN ('entrada', 'intermediario', 'intermediario_avancado', 'superior', 'luxo')),
  nivel_tecnico TEXT CHECK (nivel_tecnico IN ('basico', 'funcional', 'intermediario', 'avancado', 'profissional', 'especializado')),
  intensidade_uso TEXT CHECK (intensidade_uso IN ('ocasional', 'frequente', 'intensivo', 'profissional')),
  posicionamento TEXT CHECK (posicionamento IN ('economico', 'essencial', 'custo_beneficio', 'equilibrado', 'design_premium', 'especializado', 'profissional', 'luxo')),
  perfis_uso TEXT[] NOT NULL DEFAULT '{}',
  finalidades TEXT[] NOT NULL DEFAULT '{}',
  criterio_verificavel TEXT,
  resumo TEXT NOT NULL,
  ideal_para TEXT NOT NULL,
  especificacoes JSONB NOT NULL DEFAULT '[]'::jsonb,
  atributos_estruturados JSONB NOT NULL DEFAULT '{}'::jsonb,
  destaques_curtos TEXT[] NOT NULL DEFAULT '{}',
  pros TEXT[] NOT NULL DEFAULT '{}',
  contras TEXT[] NOT NULL DEFAULT '{}',
  imagem_url TEXT,
  imagem_alt TEXT,
  fonte_especificacoes TEXT NOT NULL,
  origem TEXT NOT NULL DEFAULT 'manual', -- manual | csv_import | shopee_open_api | mercadolivre_commercial_api
  status_editorial TEXT NOT NULL CHECK (status_editorial IN ('rascunho', 'em_revisao', 'publicado', 'arquivado')) DEFAULT 'publicado',
  atualizado_em DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS variantes_produto (
  id BIGSERIAL PRIMARY KEY,
  produto_id TEXT NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  codigo TEXT NOT NULL,
  rotulo TEXT NOT NULL,
  valores TEXT[] NOT NULL DEFAULT '{}',
  UNIQUE (produto_id, codigo)
);

CREATE TABLE IF NOT EXISTS atributos_produto (
  id BIGSERIAL PRIMARY KEY,
  produto_id TEXT NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  codigo_atributo TEXT NOT NULL,
  valor_texto TEXT,
  valor_numerico DOUBLE PRECISION,
  valor_booleano BOOLEAN,
  UNIQUE (produto_id, codigo_atributo)
);

-- 6. OFERTAS DE AFILIADOS MULTILOJAS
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

-- 7. DESCOBERTA POR NECESSIDADE (USE CASES)
CREATE TABLE IF NOT EXISTS jornadas_necessidade (
  slug TEXT PRIMARY KEY,
  titulo TEXT NOT NULL,
  pergunta_consumidor TEXT NOT NULL,
  resumo TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ativo', 'em_expansao', 'arquivado')) DEFAULT 'em_expansao',
  departamentos_slugs TEXT[] NOT NULL DEFAULT '{}',
  categorias_slugs TEXT[] NOT NULL DEFAULT '{}',
  tipos_produto_slugs TEXT[] NOT NULL DEFAULT '{}',
  criterios_escolha TEXT[] NOT NULL DEFAULT '{}',
  finalidade_filtro TEXT NOT NULL,
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. CONTEÚDOS EDITORIAIS (RANKINGS, GUIAS, COMPARATIVOS E FORMATOS D-015)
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
  entidade TEXT NOT NULL, -- departamento | tipo_produto | produto | oferta | ranking | guia | comparativo | cron
  entidade_id TEXT NOT NULL,
  acao TEXT NOT NULL,
  origem TEXT NOT NULL,
  detalhes JSONB NOT NULL DEFAULT '{}'::jsonb,
  registrado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. ÍNDICES DE ESCALABILIDADE (100 -> 50.000+ PRODUTOS)
CREATE INDEX IF NOT EXISTS idx_produtos_categoria ON produtos(categoria_slug);
CREATE INDEX IF NOT EXISTS idx_produtos_dept_tipo ON produtos(departamento_slug, tipo_produto_slug);
CREATE INDEX IF NOT EXISTS idx_produtos_nivel_faixa ON produtos(tipo_produto_slug, nivel_contextual_slug, faixa_mercado);
CREATE INDEX IF NOT EXISTS idx_produtos_marca ON produtos(marca);
CREATE INDEX IF NOT EXISTS idx_produtos_perfis_gin ON produtos USING GIN (perfis_uso);
CREATE INDEX IF NOT EXISTS idx_produtos_finalidades_gin ON produtos USING GIN (finalidades);
CREATE INDEX IF NOT EXISTS idx_produtos_atributos_gin ON produtos USING GIN (atributos_estruturados);
CREATE INDEX IF NOT EXISTS idx_atributos_produto_lookup ON atributos_produto(codigo_atributo, valor_texto, valor_numerico, valor_booleano);
CREATE INDEX IF NOT EXISTS idx_ofertas_status ON ofertas_afiliados(status_link);
CREATE INDEX IF NOT EXISTS idx_rankings_status ON rankings(status, categoria_slug);
CREATE INDEX IF NOT EXISTS idx_historico_data ON historico_atualizacoes(registrado_em DESC);
