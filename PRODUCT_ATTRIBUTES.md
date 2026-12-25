# PRODUCT_ATTRIBUTES.md — Atributos Dinâmicos por Tipo de Produto (20 Schemas)

> **Última atualização**: `2026-12-25` · **Motor**: [`lib/discovery.ts`](file:///c:/repositorios/afiliado-ml/lib/discovery.ts) · **Schemas**: [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts)

---

## 1. Como Funcionam os Atributos Dinâmicos

- Cada `TipoProduto` define seu próprio array `atributosDefinidos` com `codigo`, `rotulo`, `tipo` (`numero`, `enum`, `booleano`, `texto`), `unidade`, `filtravel`, `comparavel` e `ordemComparacao`.
- No explorador [`/explorar`](file:///c:/repositorios/afiliado-ml/app/explorar/page.tsx), os atributos específicos **só aparecem** quando há um único tipo de produto ativo — nunca mostrando campos de smartphone para quem filtra air fryers, e nunca exibindo filtros com contagem zero.
- O comparador inteligente (`compararProdutosContextualmente`) recusa comparar produtos de tipos incompatíveis (ex.: Air Fryer × Mouse Gamer) com alerta claro ao usuário.

---

## 2. Catálogo Completo dos 20 `TipoProduto` Modelados

### 9 Tipos Ativos (47 produtos verificados)
1. `air-fryer` — Capacidade (L), Potência (W), Formato, Painel, Visor frontal.
2. `cafeteira` — Sistema de extração, Pressão (bar), Reservatório (ml), Espumador de leite fresco.
3. `smartphone` — Tipo de tela, Taxa (Hz), OIS, Proteção IP, Bateria (mAh), Recarga (W).
4. `notebook` — Tela (pol), Resolução, RAM expansível, Armazenamento, Teclado ABNT2.
5. `fone-bluetooth` — Formato, ANC, Autonomia máx. (h), Multiponto, Hi-Res.
6. `aspirador-robo` — Navegação, Sucção (Pa), Base automática, Perfil slim, Reservatório (ml).
7. `teclado-mecanico` — Formato, Layout ABNT2, Hot-Swap, Família de switches.
8. `mouse-gamer` — Peso (g), Sem fio 2,4 GHz, Formato/pegada, DPI máximo.
9. `headset-gamer` — Drivers (mm), Microfone destacável, Conexão, Haste metálica.

### 11 Tipos Blueprint Prontos para Expansão (`em_expansao` — zero refatoração de código)
10. `cadeira-ergonomica` (Escritório) — Peso suportado, revestimento, NR-17, ajuste de braços.
11. `furadeira-parafusadeira` (Ferramentas) — Torque (Nm), alimentação, impacto, motor brushless.
12. `tenis-corrida` (Esportes) — Drop (mm), peso (g), placa propulsora.
13. `secador-modelador` (Beleza) — Potência (W), tipo de motor, íons.
14. `mala-viagem` (Viagem) — Padrão bordo ANAC, material do casco, cadeado TSA.
15. `roupa-esportiva` (Moda) — Tecido principal, proteção UV50+, secagem rápida.
16. `colchao` (Móveis/Decoração) — Estrutura, suporte por pessoa (kg), altura (cm), selo Inmetro.
17. `bicicleta` (Esportes) — Aro (pol), material do quadro, tipo de freio.
18. `acessorio-pet` (Pets) — Porte indicado, material seguro, desmontável/lavável.
19. `cadeirinha-bebe` (Bebês) — Grupos de peso, ISOFIX, rotação 360°, registro Inmetro.
20. `camera-seguranca-smart` (Casa Inteligente) — Resolução, uso externo IP65+, gravação local microSD.
