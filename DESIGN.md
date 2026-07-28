# Design

## Direção Atual

Este site parte diretamente do repositório `LosChupeteiros/catalogo_skidpower`.
A experiência principal é uma apresentação fixa, sem scroll de página, com:

- placa clara ou carbono sobre fundo escuro, conforme o tema;
- logo, navegação, idiomas e contatos no topo;
- conteúdo trocando à esquerda;
- vídeo industrial grande e estável à direita;
- navegação por clique, wheel e setas do teclado;
- selo ISO 9001 SVG persistente nas abas institucionais, sem moldura visual e no lugar do contador numérico;
- Inpro/Seal como aba da própria home.

As rotas técnicas expandem essa linguagem sem abandonar a placa fixa.

## Conceito

**Catálogo cinematográfico de engenharia.**

A interface deve parecer uma apresentação técnica de alto padrão: limpa,
precisa, com pouco texto, produto em destaque e caminho direto para produto,
solução, empresa, Inpro/Seal, orçamento e catálogos/datasheets.

## Contrato De Layout

- A home ocupa `100vh`.
- `body` usa `overflow: hidden`.
- Nenhuma seção da home deve empilhar e gerar scroll.
- Conteúdo muda in-place por estado.
- O vídeo permanece estável enquanto o texto troca, usa `object-fit: contain`,
  não recebe controles e roda a `0.8x` nos dois temas. O tema claro usa `background.mp4`; o
  escuro usa `background_black.mp4`. A troca acontece por crossfade somente
  depois que o novo master pode tocar. A nave é transparente e flutua sobre a
  dissolução superior; uma máscara horizontal revela o filme progressivamente.
- O tema escuro não é inversão automática: usa superfícies carbono, texto claro,
  divisórias grafite, logo branca e desenhos dimensionais preservados em bancada
  branca quando a leitura técnica exigir.
- O indicador inferior nunca pode ficar embaixo de botões ou texto.
- Em desktop, o vídeo aparece. Em telas menores, ele pode ser ocultado para manter a placa limpa.
- `Produtos` vem logo após `Início`: hover abre o dropdown, a área de hover é
  contínua até o painel e o clique fecha o menu e troca o conteúdo esquerdo para
  `Catálogos técnicos`, sem rota institucional.
- A tela Início não repete cards de produto: usa a tese “Engenharia que entrega
  excelência.” em caixa mista e escala dominante, CTA preto, CTA secundário
  branco com borda e uma faixa de clientes sem cards. A copy ocupa metade real
  do desktop e preserva o eixo histórico alinhado à marca; a segunda linha do
  título mantém `entrega excelência.` como uma unidade visual. A grade de oito
  linhas pertence somente ao painel Produtos.
- O painel de catálogos não repete CTAs de orçamento ou download sob a grade;
  usa a altura liberada para cards quadrados maiores.
- A aba Empresa não usa mapa embutido; usa a fotografia real da fachada como
  palco arquitetônico amplo, recortado para manter a logo iluminada visível,
  seguida de endereços fortes e botões individuais para Maps. O título permanece
  em uma linha e a prova social pertence à Início.
- A aba Soluções abre em `Capacidades`, com quatro linhas editoriais sem cards:
  engenharia de aplicação, Painéis e SKIDs, projetos customizados e
  confiabilidade. `Atualizações` troca o conteúdo pelo feed Elfsight; overflow
  ocorre apenas dentro do post, nunca no `body`.
- A aba Inpro/Seal não envia o usuário ao site externo. Ela sintetiza no próprio
  painel Bearing Isolators, Air Mizer Shaft Seals, outras tecnologias,
  aplicações e o suporte de engenharia da Skid Power.
- `/fittings`, `/fittings/[slug]`, `/pipe-fittings`, `/pipe-fittings/[slug]`,
  `/valves`, `/valves/[slug]`, `/panels`, `/skid-services`, `/tubings`,
  `/flanges`, `/flanges/f300`,
  `/manifolds` e `/quote` também ocupam o viewport inteiro e não geram scroll no
  `body`.
- Hubs técnicos calculam a quantidade de fileiras antes de renderizar a grade.
  Uma fileira preserva cards quadrados; duas fileiras dividem a altura realmente
  disponível e mantêm o último card integralmente dentro da placa.
- Em desktops baixos (`820px` e, de forma mais intensa, `680px`), títulos,
  intervalos e textos de apoio compactam progressivamente. Produtos, ações e
  dados técnicos continuam visíveis.
- Tabelas, seletores, listas e formulários podem rolar apenas dentro de suas áreas delimitadas.
- Wheel, swipe e setas mudam famílias ou painéis; interações iniciadas em controles e áreas roláveis ficam isoladas.
- No mobile, o catálogo pagina os itens em grupos de quatro e a cotação alterna entre Lista e Mensagem.

## Painéis

- A rota `/panels` usa uma bancada de engenharia assimétrica: narrativa e ações
  à esquerda, fotografia real do painel em escala dominante à direita.
- A visão geral oferece três ações no mesmo nível: `Construir meu painel`,
  `Ver Planos API` e `Falar com engenharia`.
- `Construa seu painel` é um briefing estruturado, não um formulário genérico.
- `Planos API` usa índice filtrável à esquerda e uma leitura funcional própria à
  direita; no mobile, o índice vira um seletor compacto.
- Referências de planos são entradas iniciais para engenharia e nunca uma
  declaração automática de conformidade.

## Serviços SKID

- `/skid-services` é uma rota própria e não aparece como aba de Painéis.
- A abertura editorial comunica coengenharia e conduz a um briefing estruturado;
  o catálogo fica à direita como prova de serviços já documentados, sem fazer do
  primeiro item toda a proposta da área.
- O briefing troca a página internamente, preserva o rascunho em `sessionStorage`
  e organiza uma mensagem para a engenharia sem usar um formulário genérico.
- `/skid-services/tube-cutting` apresenta `Corte de tubo` em uma ficha curta,
  usa somente os dados do catálogo específico e oferece ação direta para a Lista
  de cotação.
- `corte_tubo_banner.c393f4cf.png` e `corte_tubo_icon.c012e896.png` representam
  os masters atuais. O hash no nome faz parte da estratégia de invalidação de
  cache da Vercel e do `next/image`.

## Tubings, Flanges E Manifolds

- `/tubings` prioriza configuração TU1, matriz dimensional e seleção direta para
  cotação. A equivalência `1 unidade = 1 barra completa de 6 m` aparece como
  faixa de fornecimento dentro do configurador e como parte do código resolvido.
  A imagem ocupa o plano direito apenas quando a altura comporta; o cabeçalho usa
  tabs distribuídas para facilitar descoberta em telas largas. O catálogo PDF
  oficial abre por uma ação compacta ao lado de `Tubing sem costura`.
- `/flanges` replica a lógica de hub técnico com um único F300, preservando
  espaço editorial sem criar produtos fictícios.
- `/manifolds` usa o hub técnico por famílias de 2, 3 e 5 vias, com fotografia
  preta dominante e cards quadrados no desktop.
- `/manifolds/[slug]` mantém o plano de produto aberto, mas não usa splitter:
  configuração e identidade ficam à esquerda, a fotografia clara domina a
  direita e a régua de relacionados ocupa a base.
- O desenho dimensional pertence exclusivamente à aba Dimensões, em bancada
  branca e sem filtros que alterem cotas.
- Construção traduz o arranjo funcional em contagens de isolamento, equalização
  e alívio; Pressão usa uma leitura técnica única, sem cards promocionais.
- Em telas baixas, texto auxiliar e espaçamentos compactam antes da peça, dos
  seletores, das tabs ou da régua relacionada.

## Válvulas

- `/valves` usa o mesmo sistema de descoberta dos hubs técnicos, com quatro
  famílias comerciais e cards quadrados de fotografia preta.
- Todas as famílias usam a mesma largura de card da família S6800 em uma malha de
  cinco colunas. No mobile, os produtos são paginados em grupos de quatro para
  manter todos os cards dentro da placa.
- `/valves/[slug]` preserva a hierarquia da ficha S68: contexto e tabs no topo,
  configuração à esquerda, splitter dominante à direita e relacionados na base.
- Visão geral, Dimensões, Construção e Pressão são painéis técnicos distintos.
  Tabelas e listas rolam somente dentro de suas superfícies.
- No mobile, o splitter permanece visível dentro do painel rolável da Visão
  geral; ele nunca é removido apenas para ganhar altura.
- Código, conexão, sistema, material, padrão de rosca e quantidade formam uma
  configuração única para a Lista de cotação.
- Válvulas roscadas exibem NPT como dado fixo. A pressão publicada fica dentro do
  configurador, reage ao tamanho selecionado quando aplicável e acompanha a RFQ.

## Ficha De Produto S68

Direção escolhida: **produto aberto no plano técnico**.

- A identificação e a cotação ocupam o eixo esquerdo; a peça em grande escala domina todo o plano direito.
- Retorno ao catálogo, marcador dourado da família e tabs dividem a mesma faixa técnica superior; a identificação grande da peça vem imediatamente abaixo.
- A identidade da peça usa apenas código e nome técnico, sem silhueta decorativa sobre o nome.
- O splitter é parte do fundo branco da página: sem card, borda ou moldura, deixando visíveis apenas a linha datum dourada e o controle.
- Na Visão Geral, código e nome ficam confinados à largura do configurador; o splitter começa logo abaixo das abas, ocupa também a altura da identificação e usa escala com margem de segurança para não cortar cotas.
- As imagens `s68-white.png` e `s68-draw.png` usam proporção 1:1 e o mesmo registro geométrico.
- Tabs compactas para Visão geral, Dimensões, Dupla anilha e Pressão ficam alinhadas à direita do contexto da família.
- Tabs ocupam quatro colunas estáveis, não exibem scrollbar e usam o indicador ativo na borda inferior.
- A aba Dupla anilha usa as anilhas frontal e traseira como amostras técnicas à esquerda, benefícios no centro e vídeo real em destaque à direita.
- Dimensões e Pressão começam em superfícies técnicas delimitadas, criando separação clara em relação à identidade da peça; tabelas de pressão mantêm cabeçalhos alinhados e uma nota de aplicação sobre o menor componente classificado.
- Peças relacionadas formam uma única régua horizontal de retângulos mais altos na base; o acesso a todas as conexões é mais largo.
- Na Visão geral, sistema e padrão de rosca ficam empilhados em um card técnico de cotação, usando seleção linear em vez de controles encapsulados.
- O padrão S68 se estende às demais peças: OD-OD usa um controle de medida legível; reduções usam seletores independentes para Tubo OD e Lado da redução; tubo-rosca usa controles separados para Tubo OD, Rosca e NPT/BSP; conexões soldáveis usam seletores independentes para Tubo OD e Ponta de solda. Seletores pareados exibem todas as medidas documentadas e mantêm apenas combinações existentes na tabela.
- O F300 mantém essa gramática com seletores independentes para Tubo OD, Flange NPS e Classe; sua fonte ANSI é somente em polegadas, o splitter usa a vista flangeada real e o corte técnico alinhado, e Dimensões inclui uma faixa técnica extraída da mensagem inferior do Excel.
- Sufixos de SKU identificam pedidos, não dimensões. A interface usa as colunas técnicas da fonte para apresentar `1/8`, `1 1/4`, `1 1/2`, milímetros e demais medidas.
- A aba Dimensões nunca mistura a subcoluna em mm dentro da visualização em polegada, nem a subcoluna em polegada dentro da visualização métrica.
- Toda linha da aba Dimensões termina em um controle `− quantidade +` fixo à
  direita. O usuário adiciona, confere e desfaz unidades sem sair da tabela.
- A confirmação do `+` é quantitativa: o botão passa a mostrar quantas unidades da
  configuração exata já estão na Lista de cotação.
- `/quote` mantém a leitura de um compositor de e-mail, com miniaturas dos itens à
  esquerda, destino comercial bloqueado, `Cc` editável, observações em primeiro
  plano e contexto técnico recolhível.
- O envio é deliberadamente transparente: o estado de sucesso só aparece após a
  API confirmar a aceitação do e-mail, acompanhado da referência da RFQ e da
  confirmação de cópia ao solicitante. Mailto, cópia e PDF permanecem como
  caminhos alternativos quando a entrega direta falha.
- O PDF usa A4, cabeçalho carbono com a logo real, faixa dourada, blocos de
  contato, miniatura e nome técnico por item, contexto, observações e rodapé
  institucional repetido em todas as páginas.
- Toda ficha de dupla anilha mantém Polegada como padrão e oferece o mesmo seletor Polegada/Milímetro na Visão Geral e em Dimensões; o F300 exibe `ANSI · Polegada` como sistema fixo porque sua planilha canônica não publica uma tabela métrica.
- A aba Dupla anilha é o mesmo componente em todas as fichas de produto.
- Desenhos técnicos permanecem claros, sem efeitos decorativos ou estilização que altere cotas.
- Movimento explica troca, montagem ou comparação; nunca é usado apenas para ornamentar.

## Catálogo Impresso

- Formato A4 vertical, 34 páginas fixas e sem conteúdo fora da área de impressão.
- Capa editorial escura com S68 dominante e quatro geometrias complementares em cards técnicos quadrados.
- Sumário visual usa miniatura real, código, nome, família e número da página.
- Páginas institucionais alternam superfícies brancas, carvão e dourado com a mesma identidade do site.
- Cada produto ocupa uma ficha completa com fotografia e desenho lado a lado, seguidos por tabelas dimensionais.
- Tabelas densas reduzem escala de forma controlada, mas preservam unidades, códigos e valores como texto selecionável.
- PT, EN e ES compartilham a mesma paginação para facilitar referência entre engenharia, comercial e clientes.
- O HTML de pré-visualização pode rolar entre folhas; essa rota é uma exceção deliberada ao contrato sem scroll das experiências interativas.

## Pipe Fittings

- A rota `/pipe-fittings` usa cards quadrados, imagem preta dominante, código K
  dourado e famílias em navegação lateral ou faixa móvel.
- A ficha mantém o produto aberto no plano branco: identidade e configuração à
  esquerda, splitter amplo à direita e relacionados em uma linha na base.
- O painel Dimensões separa `in` e `mm`, preserva o tamanho nominal da rosca em
  polegada e fixa a ação `+` no final de cada linha.
- Pressão usa uma tabela técnica única, não cards decorativos, e exibe contexto
  de aplicação ao lado.
- Especificação combina uma imagem de produto escura com linhas documentais
  claras; não repete promessas genéricas de qualidade.
- NPT e BSPT são opções funcionais do pedido. Não apresentar BSP como BSPT nem
  converter automaticamente tamanhos nominais de rosca.

## Prioridade Visual

1. Logo e navegação precisam estar alinhadas.
2. Título, subtítulo e CTAs de cada slide devem nascer no mesmo eixo.
3. O produto/vídeo é o protagonista visual.
4. Dourado é acento, não tema inteiro.
5. Texto deve estar em PT/EN/ES com acentos corretos.

## Não Fazer

- Não construir uma homepage longa.
- Não criar blocos corporativos genéricos.
- Não usar textos com cara de IA, superlativos vazios ou promessas sem prova.
- Não remover PT/EN/ES, LinkedIn, YouTube ou WhatsApp.
- Não trocar o vídeo por bloco cinza.
- Não esconder o produto principal: conexões dupla anilha.
- Não tratar S68 como nome da linha inteira de dupla anilha.
- Não criar rota separada para Inpro/Seal nesta fase.
- Não usar contador de páginas `01 / 05`.
- Não usar linguagem de carrinho, preço ou checkout no fluxo de cotação.
- Não converter cotas ou pressões automaticamente.
- Não transformar o catálogo em uma grade genérica de cards decorativos.
- Cards de produto são quadrados, com imagem dominante e código dourado integrado ao nome.
- O título `S68` usa preto forte; dourado permanece nos códigos e estados de seleção.
- O selo ISO não ocupa `/fittings`, `/fittings/s68` ou `/quote`; nessas rotas, a altura inferior pertence ao conteúdo técnico.
