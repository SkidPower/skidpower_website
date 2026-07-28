# Skid Power Design System

Leia este arquivo antes de criar qualquer página, slide ou componente novo.

Stack: Next.js App Router, TypeScript, Tailwind CSS v4 e Framer Motion.

## Fonte De Verdade

O design base desta fase é o repositório:

`LosChupeteiros/catalogo_skidpower`

O site deve preservar essa lógica:

- uma única placa fixa, clara ou carbono conforme o tema;
- sem scroll de página;
- conteúdo à esquerda;
- vídeo industrial grande à direita, preservado no palco com `object-fit: contain`;
- navegação por navbar, wheel e teclado;
- seletor PT/EN/ES;
- nav com texto simples, inclusive `Inpro/Seal`;
- logo Inpro/Seal apenas no slide Inpro/Seal e no atalho visual da home, nunca no nav;
- LinkedIn, YouTube e WhatsApp no topo;
- selo ISO 9001 fixo na placa principal da home usando o PNG transparente, sem moldura, no lugar do contador numérico.

## Paleta

Use apenas tokens de `app/globals.css`.

| Token | Uso |
|---|---|
| `ink` | títulos e texto forte |
| `ink-soft` | parágrafos |
| `ink-faint` | labels e navegação inativa |
| `strong` | botão sólido, cabeçalho de tabela e palco preto |
| `page` | fundo escuro externo |
| `surface-card` | placa e superfícies principais |
| `surface` | campos e planos secundários |
| `line` | divisórias e bordas finas |
| `gold` | acento ativo, hover e progresso |
| `gold-deep` | detalhes técnicos |
| `gold-bright` | brilho pontual |

Dourado é assinatura, não preenchimento de seção. A rampa é deliberadamente
mais saturada para se aproximar do ouro líquido dos dois vídeos.
No tema claro, a base é `#F0B90B`, com brilho `#FFE37D` e profundidade
  `#A86700`. No tema escuro, a base sobe para `#FFC21C`, com brilho `#FFE68C`
  e profundidade `#F0B51A`. Eyebrows institucionais e o dado `+421` usam um
  dourado chapado, mais claro e legível, sem gradiente.

Ênfases grandes usam `.text-gold-gradient`, copiada da apresentação da linha
S6800: `gold-deep → gold → gold-bright → gold` em 100 graus. Aplicar apenas à
palavra ou frase-chave do título, como `excelência.`, nunca ao título inteiro,
parágrafos, tabelas ou fundos.

## Tema

- `ThemeProvider` mantém `light | dark` em `localStorage`.
- A aplicação antecipada em `app/layout.tsx` evita flash de tema incorreto.
- O cabeçalho institucional e o `RouteHeader` compartilham o mesmo controle.
- Tema claro: `background.mp4`, `logo_preto.png` e ISO em sua cor original.
- Tema escuro: `background_black.mp4`, `logo_branco.png` e ISO branco.
- Nunca inverter fotografias, imagens de produto ou desenhos técnicos.
- Logos monocromáticas de clientes podem mudar de preto para branco.
- Componentes novos usam tokens; não usar `bg-white`, `bg-black` ou hex para
  superfícies de interface.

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
- Em hubs de catálogo, o número de fileiras define a grade: uma fileira preserva
  cards quadrados; duas fileiras dividem a altura interna disponível para que o
  último card permaneça integralmente dentro da placa.
- Use modos compactos por altura em `820px` e `680px`. Reduza primeiro espaços,
  textos descritivos e elementos de apoio; não esconda produtos, controles ou
  ações essenciais.
- Rotas internas usam `SiteShell` e `RouteHeader` para preservar placa, logo, idiomas, redes e acesso à lista de cotação.
- Use `h-dvh`, `min-h-0` e trilhas estáveis para impedir que conteúdo dinâmico redimensione o viewport.
- Scroll interno deve receber `data-wheel-lock` para não trocar o painel enquanto o usuário consulta dados.
- `/panels` mantém três tabs internas: `Visão geral`, `Construa seu painel` e
  `Planos API`. O painel fotográfico é o elemento dominante; o configurador usa
  decisões técnicas e gera um resumo para engenharia. A biblioteca cobre os 26
  planos de referência com texto e fluxo próprios, sem reutilizar arte de
  terceiros. Referências API são apenas entradas de briefing até validação
  formal.
- `/skid-services` é independente e alterna entre apresentação e briefing, sem
  reaproveitar as tabs de Painéis. No mobile, apenas o conteúdo interno rola.

## Componentes

Botões:

- CTA primário: fundo `ink`, texto branco, hover dourado.
- CTA secundário: borda `line`, fundo branco translúcido, hover dourado.
- A tela Início não possui grade de famílias. O segundo painel, `Produtos`, usa
  oito cards com fotografia, overlay concentrado na base e ação curta. No
  desktop são quatro colunas por duas fileiras; no mobile, duas colunas por
  quatro fileiras compactas.
- `Produtos` possui chevron e dropdown no nav. Hover abre o menu e o invólucro
  do painel começa em `top: 100%`, usando padding interno como ponte de hover;
  clique no rótulo fecha o dropdown e troca para `Catálogos técnicos`. Cada
  opção do menu abre sua rota, datasheet ou solução.
- Rotas técnicas preservam a mesma sequência
  `Início · Produtos · Empresa · Soluções · Inpro/Seal` e o mesmo dropdown.
  Nunca substituir `Produtos` por `Catálogos` no `RouteHeader`.
- O painel `Catálogos técnicos` não possui CTAs inferiores; seus oito cards usam
  toda a largura disponível da coluna ampliada.

Na tela Início, as ações vêm antes da prova social:

- `Solicitar orçamento`;
- `Conhecer produtos`, como botão branco com borda e a mesma escala do CTA
  primário;
- Petrobras, UFRJ, Siemens, Suzano e Nitrotec aparecem em uma faixa de confiança
  com título próprio e logos sem cards;
- `+421` é um dado tipográfico integrado, sem card preto;
- não repetir a régua `Desde / Fabricação / Presença` na Início.

O título da Início usa duas linhas semânticas, caixa mista, peso alto e entrelinha
compacta: `Engenharia que` / `entrega excelência.`. Em telas estreitas, a escala
responde à largura útil para preservar essas duas linhas sem cortes. Não usar
caixa alta integral, slogan genérico ou botão dourado em formato de cápsula.
O CTA preto muda para dourado no hover; não usar cinza. A nave permanece
transparente para que o blur superior do filme continue visível.
O master 16:9 usa `object-fit: contain` sobre a superfície do tema; não ampliar com `cover`,
pois isso recorta os tubos superiores e a conexão inferior.

Na Empresa, `fachada_skid.png` ocupa um palco horizontal amplo com
`object-position` orientado à logo iluminada da fachada e legenda discreta. O
título fica em uma linha. Os três endereços preservam divisão por linhas, função
operacional e ação individual para o mapa.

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

Catálogo de válvulas:

- quatro famílias visíveis: Retenção S400, Agulha S99, Esfera S6800 e Esfera S710;
- cards usam fotografia preta, código mono dourado, nome técnico e ação curta;
- famílias de dois ou três modelos usam três colunas no desktop; a família de
  cinco modelos usa cinco colunas;
- no mobile, renderizar no máximo quatro modelos por painel, em grade 2 × 2,
  com paginação interna;
- fichas usam quatro tabs: Visão geral, Dimensões, Construção e Pressão;
- `product.png` e `drawing.png` compõem o splitter sem moldura ornamental;
- toda linha dimensional termina em `+` e adiciona uma unidade da variante
  selecionada à Lista de cotação;
- valores em polegada e milímetro permanecem como strings da fonte. Colunas
  publicadas somente em milímetro exibem apenas `mm`;
- no mobile, o splitter integra a área rolável da Visão geral e a régua de
  relacionados permanece ancorada na base.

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
- itens usam miniatura técnica, identificação, configuração e quantidade;
- `Para` é bloqueado em `vendas@skidpower.com`; `Cc` permanece editável e aceita
  qualquer endereço válido;
- observações livres aparecem antes dos dados de contato; aplicação, fluido,
  pressão e condições ficam em contexto técnico recolhível;
- CTA final `Enviar solicitação` usa a API do site, exibe progresso e só confirma
  sucesso depois da aceitação do provedor;
- falhas preservam o rascunho e revelam o fallback para o cliente de e-mail;
  ações auxiliares copiam a solicitação ou geram um PDF A4 de marca;
- telefone aceita máscara brasileira de fixo ou celular; pressão aceita apenas
  valores numéricos; entrega usa uma lista de UFs;
- estados obrigatórios: vazio, edição, validação, enviando, enviado com referência,
  copiado, PDF gerado e erro recuperável.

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
- a prova social pertence à Início; Empresa prioriza fachada e endereços;
- a proporção texto/vídeo pode ampliar a coluna esquerda somente em Empresa e
  Soluções.

Soluções:

- `Capacidades` é a vista inicial e usa quatro linhas editoriais separadas por
  divisórias, sem grade de cards;
- `Atualizações` mantém o widget Elfsight informado pelo cliente, com apenas o
  label `Último post público` e CTA `Ver LinkedIn`;
- em monitores baixos, o texto introdutório é suprimido e o widget recebe
  rolagem interna isolada; wheel dentro do post nunca troca o painel;
- Inpro/Seal é acessado por navegação interna, nunca por link para o site
  externo. Sua aba usa dois pilares técnicos sem cards: Bearing Isolators e Air
  Mizer Shaft Seals, seguidos de tecnologias, aplicações e suporte local.

Ícones:

- linha fina, `currentColor`, `strokeWidth 1.5`;
- sociais podem ser glyphs preenchidos.

## Vídeo

O palco institucional usa `public/assets/background.mp4`, sem controles ou
overlay, com `playbackRate = 0.8` nos dois temas e loop
nativo imediato.

Enquanto os vídeos CAD reais não existirem nas fichas técnicas, usar o vídeo da válvula do repositório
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
- Toda tabela de Dimensões mantém uma coluna fixa à direita com
  `− quantidade +`; o decremento em uma unidade remove a linha quando chega a zero.
- PDFs de cotação usam logo branca no cabeçalho carbono, acento dourado,
  referência da RFQ, dados do solicitante, miniaturas, nome técnico, configuração,
  quantidade, contexto e rodapé institucional em todas as páginas.
- A lista limita-se a 50 linhas distintas e permanece local; dados de contato
  continuam somente na sessão do navegador.
- `/pipe-fittings` contém sete famílias e 19 códigos K com mídia e fonte
  dimensional normalizadas.
- Fichas roscadas abrem em Polegada; Milímetro troca somente cotas físicas e
  mantém a rosca nominal em polegada.
- Itens Pipe Fittings entram na mesma Lista de cotação com NPT/BSPT, material e
  combinação dimensional resolvidos novamente no servidor.
- O hub `/valves` mantém todos os cards na mesma escala da família S6800; modelos
  roscados usam NPT fixo e o configurador exibe a pressão publicada da variante.
- TU1 explicita `6 M` no código configurado e preserva `1 unidade = 1 barra
  completa de 6 m` no configurador, na Lista de cotação e no e-mail.
- O PDF do TU1 abre por `Ver catálogo` ao lado do título da bancada, sem
  substituir o configurador técnico.
- `/manifolds` contém 2, 3 e 5 vias; cada ficha usa foto clara na Visão geral,
  foto preta no hub/relacionados e desenho apenas em Dimensões.
- Manifolds não usam splitter. Interfaces, gaxeta, ponta da haste, material e
  quantidade formam uma variante canônica resolvida novamente no servidor.
- PDFs de terceiros usados como referência de Manifolds nunca entram em
  `public/`, downloads ou links visíveis.
- `/skid-services` separa a proposta ampla de coengenharia dos itens de serviço.
  O briefing usa campos estruturados, honeypot, tempo mínimo, rascunho de sessão,
  envio Resend e fallback por e-mail.
- `/quote` envia um único e-mail HTML de marca para Vendas, com solicitante e Cc
  opcional na mesma conversa. O feedback usa estados explícitos de enviando,
  enviado e falha; o check de sucesso nunca é otimista.
- `Corte de tubo` usa mídia versionada e rota própria, entra na Lista de cotação
  como `service` e nunca herda material, rosca ou sistema de medida de componentes.
