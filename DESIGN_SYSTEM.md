# Skid Power Design System

Leia este arquivo antes de criar qualquer página, slide ou componente novo.

Stack: Next.js App Router, TypeScript, Tailwind CSS v4 e Framer Motion.

## Fonte De Verdade

O design base desta fase é o repositório:

`LosChupeteiros/catalogo_skidpower`

O site deve preservar essa lógica:

- uma única placa fixa;
- sem scroll de página;
- conteúdo à esquerda;
- vídeo grande à direita;
- navegação por navbar, wheel e teclado;
- seletor PT/EN/ES;
- nav com texto simples, inclusive `Inpro/Seal`;
- logo Inpro/Seal apenas no slide Inpro/Seal e no atalho visual da home, nunca no nav;
- LinkedIn, YouTube e WhatsApp no topo;
- selo ISO 9001 fixo na placa principal da home usando o SVG original, sem moldura, no lugar do contador numérico.

## Paleta

Use apenas tokens de `app/globals.css`.

| Token | Uso |
|---|---|
| `ink` | títulos, texto forte e botão sólido |
| `ink-soft` | parágrafos |
| `ink-faint` | labels e navegação inativa |
| `page` | fundo escuro externo |
| `white` | placa principal |
| `line` | divisórias e bordas finas |
| `gold` | acento ativo, hover e progresso |
| `gold-deep` | detalhes técnicos |
| `gold-bright` | brilho pontual |

Dourado é assinatura, não preenchimento de seção.

## Tipografia

- Inter via `next/font/google`.
- Títulos: `font-bold`, `tracking-normal`, altura de linha compacta.
- Corpo: curto, direto e legível.
- Labels técnicos podem usar uppercase com tracking positivo, mas com moderação.
- Mono apenas para contador, códigos ou dados técnicos.

Não usar `tracking-tight`.

## Layout

- `html`, `body` e `main` ocupam a altura inteira.
- `body` permanece `overflow: hidden`.
- Header dentro da placa.
- Conteúdo troca in-place com `AnimatePresence`.
- Indicador inferior fica livre de CTAs.
- A coluna de vídeo não recebe z-index que quebre a composição.
- Cada slide deve caber em 100vh sem exigir scroll.
- Rotas internas usam `SiteShell` e `RouteHeader` para preservar placa, logo, idiomas, redes e acesso à lista de cotação.
- Use `h-dvh`, `min-h-0` e trilhas estáveis para impedir que conteúdo dinâmico redimensione o viewport.
- Scroll interno deve receber `data-wheel-lock` para não trocar o painel enquanto o usuário consulta dados.

## Componentes

Botões:

- CTA primário: fundo `ink`, texto branco, hover dourado.
- CTA secundário: borda `line`, fundo branco translúcido, hover dourado.
- Botões de produto da home: grupo único, sem borda externa envolvendo o grid, com imagem de fundo bem visível, overlay mais escuro apenas na área do texto e Inpro/Seal pequeno no canto superior direito quando necessário.

Na home, os CTAs principais vêm antes do grid visual:

- `Solicitar orçamento`;
- `Catálogos / Datasheets`;
- grid de famílias logo abaixo.

Cards internos:

- usar `rounded-lg`;
- borda `border-line`;
- fundo branco translúcido;
- sombra apenas quando realmente necessária no hover.

Catálogo navegável:

- seletor de famílias em trilho vertical no desktop e faixa horizontal no mobile;
- cards com código mono, nome técnico, imagem dominante e estado honesto;
- cards usam proporção 1:1; código e nome compartilham a assinatura inferior sobre a imagem;
- imagem temporária deve ser marcada discretamente;
- as 24 peças publicadas possuem rota detalhada; S68 é a referência de interação;
- deep links usam `?family=<id>&product=<code>`.

Ficha técnica S68:

- ordem vertical obrigatória: faixa conjunta de retorno/família/tabs, identidade da peça, conteúdo ativo e régua relacionada;
- no desktop, retorno e família ocupam o eixo esquerdo da faixa superior; as tabs ficam alinhadas no eixo direito e a identidade aparece imediatamente abaixo;
- a identidade usa código e nome técnico em uma única base, sem silhueta decorativa;
- a visão geral usa duas zonas no desktop: cotação ampliada à esquerda e splitter dominante à direita;
- configuração e SKU resolvido ficam na coluna esquerda dentro de um único card técnico com borda fina, fundo claro e raio discreto;
- seletores de sistema e rosca na cotação usam indicador inferior dourado, sem fundo de card; tubo e rosca usam campos sublinhados;
- o resultado da configuração e a quantidade usam a mesma linha de base; o SKU tem peso tipográfico maior;
- polegada é o estado inicial da S68;
- a última linha do configurador usa Tubo OD, Rosca e Material; Inox 316L é o padrão, com Cobre e UNS S32750 (Super Duplex) como alternativas;
- material é um atributo separado do código dimensional e participa da identidade da linha de cotação;
- variantes visíveis usam `S68 1/8 OD X 1/8 NPT`, com espaços ao redor do `X`;
- NPT/BSP é metadado separado do código oficial;
- comparador usa `role="slider"`, setas, Home e End;
- imagens-mestre do comparador S68 usam proporção 1:1, preferencialmente `2048 × 2048 px`, com produto e desenho registrados na mesma posição;
- produto e desenho usam fundo branco contínuo para desaparecerem no plano da página;
- o comparador não usa card, borda, raio ou sombra; apenas a linha dourada e o controle indicam a interação;
- tabelas têm cabeçalho fixo e rolagem interna;
- a aba Dimensões usa `s68-draw.png` como desenho de referência e mantém as tabelas canônicas do catálogo separadas;
- a aba Dupla anilha usa `anilha_frente.png` e `anilha_back.png` em duas amostras alinhadas, benefícios numerados no centro e `dupla_anilha.mp4` em um palco escuro à direita;
- o vídeo técnico usa reprodução automática silenciosa, `playsInline` e um único master pré-renderizado com avanço, pausa de um segundo, retorno e nova pausa, executado com loop nativo para não haver piscada;
- o vídeo da dupla anilha não expõe controles, botões, textos, gradientes ou qualquer overlay;
- a aba Pressão alinha a linha contextual dos três quadros e informa que a pressão do conjunto é limitada pelo componente de menor capacidade;
- peças relacionadas usam uma única régua horizontal de retângulos mais altos com famílias variadas; o último acesso ao catálogo é mais largo e usa a marca d'água dourada no lugar de um ícone genérico;
- a régua fica ancorada na base da ficha e ocupa toda a largura disponível;
- no mobile, a régua rola internamente e nunca aumenta a largura do grid;
- em telas baixas, a régua reduz a altura para preservar o splitter;
- tabs ficam acima do conteúdo, em quatro colunas, com indicador ativo na borda inferior.

Demais fichas de dupla anilha:

- reutilizam o mesmo plano técnico, splitter, cotação, tabs e régua relacionada da S68;
- usam `black.png` somente em catálogo e relacionados; `product.png` e `drawing.png` formam o splitter;
- exibem Polegada e Milímetro na Visão Geral e em Dimensões, sempre com Polegada como estado inicial;
- OD-OD igual usa um seletor de medida; redução usa a combinação de ODs; tubo-rosca separa Tubo OD, Rosca e NPT/BSP;
- o sufixo do SKU nunca substitui a dimensão nominal na interface;
- tabelas preservam as cotas da fonte, mas separam subcolunas: polegada mostra apenas `in` e milímetro apenas `mm`;
- o pipeline lê todas as páginas das fichas e bloqueia a geração se um produto público perder um dos dois sistemas;
- valores mistos de polegada usam espaço, como `1 1/8`, `1 1/4` e `1 1/2`;
- a aba Dupla anilha reutiliza integralmente o componente premium da S68;
- tabelas usam rolagem restrita à área técnica;
- códigos sem mídia e fonte dimensional entregues não aparecem no catálogo público.

Cotação:

- ícone `FileText`, nunca carrinho;
- lista editável à esquerda, mensagem estruturada à direita;
- campos de mensagem parecem linhas de e-mail, não formulário de contato genérico;
- `Cc` fica no cabeçalho e só aceita endereço do mesmo domínio do remetente;
- CTA final usa `Enviar solicitação`; fallback usa `Abrir no meu e-mail`;
- estados obrigatórios: vazio, edição, envio, sucesso, erro e fallback.

Catálogos:

- todos os botões de catálogo usam fundo `ink`;
- imagens dos cards devem ser grandes, em recorte horizontal próximo de 2:1, com pouco padding e zoom suficiente para a peça dominar o botão;
- rótulo de ação em PT/ES: `Ver catálogo`;
- rótulo de ação em EN: `View datasheet`.
- o catálogo de dupla anilha usa preview A4 em `/catalog/fittings?lang=<locale>` e PDFs localizados em `public/assets/catalogs`;
- a capa impressa usa uma composição de cinco produtos em cards escuros, com S68 dominante, códigos dourados e nomes localizados;
- folhas A4 usam milímetros como unidade de layout, `@page` sem margem e a última folha nunca mantém `break-after`;
- imagens impressas passam pelo otimizador do Next em resolução compatível com A4; desenhos recebem qualidade maior que miniaturas;
- a geração de PT, EN e ES ocorre em processos separados para evitar retenção de memória do compositor PDF;
- toda revisão exige contagem de 34 páginas, verificação de texto selecionável e inspeção visual das capas e páginas mais densas.

Empresa:

- não usar mapa embutido;
- endereços aparecem como linhas grandes, com botão `Abrir no mapa`;
- logos de clientes ficam pretas, sem borda e em régua/carrossel de uma linha usando os PNGs de `public/marcas`.

Soluções:

- LinkedIn usa o widget Elfsight informado pelo cliente, com apenas o label `Último post público` e CTA `Ver LinkedIn` no cabeçalho;
- frentes de atuação aparecem em linha compacta, não como grade de cards.

Ícones:

- linha fina, `currentColor`, `strokeWidth 1.5`;
- sociais podem ser glyphs preenchidos.

## Vídeo

Enquanto os vídeos CAD reais não existirem, usar o vídeo da válvula do repositório
como placeholder premium. Nunca substituir por caixa cinza.

Requisitos:

- `autoplay`;
- `loop`;
- `muted`;
- `playsInline`;
- WebM + MP4 + poster.

Futuros vídeos devem mostrar montagem, abertura/fechamento ou desmembramento da peça.

## i18n

Textos institucionais ficam em `lib/i18n.ts`. Dicionários extensos e específicos
de uma rota podem ficar junto ao componente da feature, desde que PT/EN/ES sejam
entregues no mesmo patch.

Idiomas obrigatórios:

- PT;
- EN;
- ES.

Nunca inserir texto visível diretamente no JSX, exceto labels técnicos impossíveis
de internacionalizar.

## Checklist

- Não há scroll de página.
- PT/EN/ES aparecem no topo.
- LinkedIn, YouTube e WhatsApp aparecem no topo.
- Acentos e cedilhas estão corretos.
- O vídeo carrega no desktop.
- O indicador inferior não sobrepõe botões.
- ISO 9001 aparece fixo nas abas institucionais da home.
- ISO 9001 usa SVG sem quadrado, card ou fundo decorativo.
- ISO 9001 não ocupa as rotas técnicas `/fittings`, `/fittings/s68` e `/quote`.
- Não há contador `01 / 05`.
- Conexões dupla anilha aparecem como produto principal.
- Inpro/Seal fica como aba da home, sem rota separada.
- O site não parece landing page genérica.
- Build passa.
- `/fittings` contém seis famílias e 25 códigos com mídia e fonte dimensional entregues.
- A terceira família usa o rótulo `Tees` em PT/EN/ES.
- O F300 aparece em Componentes com `Tubo OD`, `Flange NPS` e `Classe` separados; usa somente `ANSI · Polegada`, preserva o código oficial e as cotas L/B/D/A/J do `Flanges_ANSI.xlsx`, e exibe a mensagem técnica inferior como uma faixa na aba Dimensões.
- `/fittings/s68` apresenta dados métricos e em polegadas separados.
- `/quote` persiste itens sem persistir dados pessoais em `localStorage`.
- Splitter funciona por mouse, touch e teclado.
- O splitter preserva margem interna para desenhos maiores; a identidade da peça não invade sua coluna nem o empurra para baixo na Visão Geral.
- Toda tabela de Dimensões mantém uma coluna de ação fixa à direita com `+` para adicionar uma unidade à Lista de cotação.
- API valida variantes no servidor e não armazena dados pessoais.
