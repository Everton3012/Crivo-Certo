# PRODUCT_ATTRIBUTES.md — Sistema de Atributos Dinâmicos e Comparações Inteligentes

> **Código-fonte real**: [`lib/validators/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/lib/validators/taxonomia.ts), [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts), [`lib/discovery.ts`](file:///c:/repositorios/afiliado-ml/lib/discovery.ts), [`components/discovery/CatalogExplorer.tsx`](file:///c:/repositorios/afiliado-ml/components/discovery/CatalogExplorer.tsx)

---

## 1. Arquitetura de Atributos por Tipo de Produto

Em vez de um formulário monolítico com centenas de colunas vazias, cada `TipoProduto` define seu próprio array **`atributosDefinidos`** com tipagem forte (`numero`, `enum`, `booleano`, `texto`), unidade física (`L`, `W`, `Pa`, `g`, `Hz`, `h`, `bar`, `mm`, `kg`, `Nm`), controle de filtrabilidade (`filtravel`) e ordenação de comparação (`comparavel`, `ordemComparacao`).

`validarIntegridadeTaxonomia()` garante que **nenhum produto** em `data/classificacao-produtos.ts` pode declarar uma chave de atributo fora do schema do seu próprio `TipoProduto`.

---

## 2. Schemas de Atributos Implementados (9 Ativos + 5 Blueprints)

| Tipo de Produto | Atributos Tipados (`codigo` · unidade) | Filtráveis no `/explorar` |
| :--- | :--- | :--- |
| **`air-fryer`** | `capacidade_litros` (L), `potencia_w` (W), `formato`, `painel`, `visor_frontal` | Capacidade, Potência, Formato, Painel, Visor transparente |
| **`cafeteira`** | `sistema_extracao`, `pressao_bar` (bar), `reservatorio_ml` (ml), `leite_fresco` | Sistema, Pressão, Espumador de leite fresco |
| **`smartphone`** | `tela_tecnologia`, `taxa_atualizacao_hz` (Hz), `camera_ois`, `protecao_ip`, `bateria_mah` (mAh), `recarga_w` (W) | Tipo de tela, OIS, Proteção IP, Recarga máxima |
| **`notebook`** | `tela_pol` (pol), `resolucao_tela`, `ram_expansivel`, `armazenamento_tipo`, `teclado_abnt2` | Resolução principal, RAM expansível, Teclado ABNT2 |
| **`fone-bluetooth`** | `formato_fone`, `tem_anc`, `autonomia_max_h` (h), `multiponto`, `hires_audio` | Formato, ANC, Multiponto, Certificação Hi-Res |
| **`aspirador-robo`** | `navegacao`, `succao_pa` (Pa), `base_automatica`, `perfil_slim`, `reservatorio_po_ml` (ml) | Navegação, Base automática, Perfil ultra slim |
| **`teclado-mecanico`** | `formato_teclado`, `layout_abnt2`, `hot_swap`, `switch_marca` | Formato, Layout ABNT2, Hot-Swap, Switches |
| **`mouse-gamer`** | `peso_g` (g), `sem_fio`, `formato_pegada`, `dpi_max` (DPI) | Sem fio 2,4 GHz, Formato de pegada |
| **`headset-gamer`** | `driver_mm` (mm), `microfone_removivel`, `conexao_headset`, `haste_metalica` | Drivers, Microfone destacável, Conexão, Haste metálica |
| **`cadeira-ergonomica`** *(blueprint)* | `peso_suportado_kg` (kg), `revestimento`, `nr17`, `ajuste_bracos` | Todos filtráveis |
| **`furadeira-parafusadeira`** *(blueprint)* | `torque_nm` (Nm), `alimentacao`, `funcao_impacto`, `motor_brushless` | Todos filtráveis |
| **`tenis-corrida`** *(blueprint)* | `drop_mm` (mm), `peso_g` (g), `placa_propulsora` | Drop, Placa propulsora |
| **`secador-modelador`** *(blueprint)* | `potencia_w` (W), `tipo_motor`, `tecnologia_ions` | Todos filtráveis |
| **`mala-viagem`** *(blueprint)* | `padrao_bordo_anac`, `material_casco`, `cadeado_tsa` | Todos filtráveis |

---

## 3. Regras dos Filtros Dinâmicos (`construirFacetasDisponiveis`)

1. **Zero filtros vazios**: opções com `contagem === 0` são eliminadas automaticamente em cada interação.
2. **Atributos contextuais sob demanda**: atributos específicos (`painel`, `camera_ois`, `perfil_slim`, etc.) aparecem **somente** quando um único `TipoProduto` está ativo (seja por clique direto no tipo ou quando os resultados filtrados convergem para um único tipo).
3. **Sem preços fabricados**: não há slider falso de preço em reais; a filtragem usa patamar de mercado (`faixaMercado`) e o visitante confere o preço ao vivo nas lojas parceiras.
4. **Reset automático de incompatibilidade**: ao trocar de `Departamento` ou `TipoProduto`, filtros de nível contextual e atributos específicos anteriores são limpos automaticamente para evitar estados mortos.

---

## 4. Regras de Comparação Inteligente (`compararProdutosContextualmente`)

1. **Bloqueio de categorias incompatíveis**: tentar comparar modelos de tipos distintos (ex.: uma Air Fryer contra um Mouse Gamer) retorna `{ compativel: false }` com explicação transparente na UI — nunca gera tabelas absurdas.
2. **Alinhamento rigoroso pelo schema**: quando 2 a 4 modelos compartilham o mesmo `TipoProduto`, a tabela monta linhas na ordem oficial de `atributosDefinidos.filter(a => a.comparavel)` somadas às dimensões de nível contextual, patamar e posicionamento.
3. **Filtro "Somente diferenças"**: oculta instantaneamente linhas em que todos os modelos selecionados empatam.
4. **Escalas proporcionais factuais**: somente atributos `tipo === "numero"` com unidade compartilhada e variação real recebem barras proporcionais calculadas por `computeColumnScales()` (`lib/rankings/spec-scales.ts`) — **zero notas inventadas**.
